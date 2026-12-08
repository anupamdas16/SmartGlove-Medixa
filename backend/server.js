import 'dotenv/config';
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {randomUUID} from 'node:crypto';import multer from 'multer';
import express from 'express';import http from 'http';import cors from 'cors';import cookieParser from 'cookie-parser';import bcrypt from 'bcryptjs';import jwt from 'jsonwebtoken';import mongoose from 'mongoose';import {rateLimit} from 'express-rate-limit';import {Server} from 'socket.io';import PDFDocument from 'pdfkit';import {PDFDocument as PDFLibDocument,StandardFonts,rgb} from 'pdf-lib';
import {connectDatabase} from './config/database.js';
import {User,PatientProfile,Hospital,Relationship,GestureRecord,SensorReading,Device,MedicalRecord,Prescription,ClinicalNote,Notification,Report,HospitalMembership,Appointment,SiteAsset} from './models/index.js';
import {auth,allow,deviceAuth} from './middleware/auth.js';
import {patientIdsFor,canAccessPatient,authorizedUserIds,resolvePatientCode} from './services/access.js';
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const uploadRoot=path.join(__dirname,'uploads');const privateUploadRoot=path.join(__dirname,'private-uploads');fs.mkdirSync(uploadRoot,{recursive:true});fs.mkdirSync(privateUploadRoot,{recursive:true});
const makeStorage=destination=>multer.diskStorage({destination:(_req,_file,cb)=>cb(null,destination),filename:(_req,file,cb)=>cb(null,`${randomUUID()}${path.extname(file.originalname).toLowerCase()}`)});
const imageUpload=multer({storage:makeStorage(uploadRoot),limits:{fileSize:5*1024*1024},fileFilter:(_req,file,cb)=>cb(null,/^image\/(jpeg|png|webp|gif)$/.test(file.mimetype))});
const documentUpload=multer({storage:makeStorage(privateUploadRoot),limits:{fileSize:10*1024*1024},fileFilter:(_req,file,cb)=>cb(null,/^(application\/pdf|image\/(jpeg|png))$/.test(file.mimetype))});
const app=express(),server=http.createServer(app);const origin=(process.env.CLIENT_ORIGIN||'http://localhost:5173').split(',');
app.use(cors({origin,credentials:true}));app.use('/uploads',express.static(uploadRoot,{fallthrough:false,maxAge:'1d'}));app.use(express.json({limit:'100kb'}));app.use(cookieParser());app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:25,standardHeaders:true,legacyHeaders:false}));
const io=new Server(server,{cors:{origin,credentials:true}});
const map={INDEX:['Index finger','I WANT TO EAT FOOD'],MIDDLE:['Middle finger','I WANT WATER'],RING:['Ring finger','I NEED MEDICINE'],LITTLE:['Little finger','I NEED ASSISTANCE'],THUMB:['Thumb','I AM COMFORTABLE']};
const asyncRoute=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
const publicUser=u=>({id:u._id,name:u.name,email:u.email,phone:u.phone,role:u.role,status:u.status,profile:{profilePicture:u.profile?.profilePicture||'',specialization:u.profile?.specialization||'',qualification:u.profile?.qualification||'',registrationNumber:u.profile?.registrationNumber||'',gender:u.profile?.gender||'',address:u.profile?.address||'',hospitalName:u.profile?.hospitalName||'',hospitalAddress:u.profile?.hospitalAddress||'',dateOfBirth:u.profile?.dateOfBirth||'',height:u.profile?.height||'',weight:u.profile?.weight||'',bloodGroup:u.profile?.bloodGroup||''}});

const makeCode=()=>String(Math.floor(1000+Math.random()*9000));
async function sendAttributedPdf(res,{filePath,fileName,mimeType,title,patientName,doctorName,body,createdAt}){
 const doc=await PDFLibDocument.create();const font=await doc.embedFont(StandardFonts.Helvetica);const bold=await doc.embedFont(StandardFonts.HelveticaBold);
 if(filePath&&mimeType==='application/pdf'){
  const bytes=await fs.promises.readFile(path.join(privateUploadRoot,path.basename(filePath)));const source=await PDFLibDocument.load(bytes);const copied=await doc.copyPages(source,source.getPageIndices());copied.forEach(page=>doc.addPage(page));
  for(const page of doc.getPages()){const {width,height}=page.getSize();page.drawText(`Uploaded by Dr. ${doctorName||'Doctor'} · ${new Date(createdAt||Date.now()).toLocaleDateString()}`,{x:36,y:18,size:8,font,color:rgb(.2,.3,.45)});}
 }else{
  const page=doc.addPage([595,842]);const {width,height}=page.getSize();page.drawText('MediXa',{x:42,y:height-55,size:24,font:bold,color:rgb(.13,.38,.8)});page.drawText(title||'Medical Document',{x:42,y:height-95,size:17,font:bold,color:rgb(.1,.14,.2)});page.drawText(`Patient: ${patientName||'Patient'}`,{x:42,y:height-125,size:10,font});page.drawText(`Uploaded / prepared by: Dr. ${doctorName||'Doctor'}`,{x:42,y:height-143,size:10,font});page.drawText(`Date: ${new Date(createdAt||Date.now()).toLocaleString()}`,{x:42,y:height-161,size:10,font});
  if(filePath&&mimeType?.startsWith('image/')){const bytes=await fs.promises.readFile(path.join(privateUploadRoot,path.basename(filePath)));const img=mimeType==='image/png'?await doc.embedPng(bytes):await doc.embedJpg(bytes);const scale=Math.min(500/img.width,500/img.height);page.drawImage(img,{x:42,y:height-700,width:img.width*scale,height:img.height*scale});}
  else {const lines=String(body||'No text details supplied.').split(/\r?\n/);let currentPage=page;let y=height-205;for(const line of lines){if(y<55){currentPage=doc.addPage([595,842]);y=790;}currentPage.drawText(line.slice(0,110),{x:42,y,size:10,font});y-=16;}}
 }
 const bytes=await doc.save();const safeName=String(fileName||'medical-record').replace(/[^a-z0-9._-]/gi,'_').replace(/\.(pdf|jpg|jpeg|png|webp)$/i,'');res.setHeader('Content-Type','application/pdf');res.setHeader('Content-Disposition',`attachment; filename="${safeName}.pdf"`);res.send(Buffer.from(bytes));
}

async function createPatientProfile(userId){for(let i=0;i<30;i++){const code=makeCode();try{return await PatientProfile.create({user:userId,patientCode:code})}catch(e){if(e?.code===11000&&e?.keyPattern?.patientCode)continue;throw e}}throw new Error('Unable to allocate a unique Patient Code after repeated collision retries. Please retry.');}
async function notify(userId,title,message,patientId){const n=await Notification.create({user:userId,title,message,relatedPatient:patientId});io.to(String(userId)).emit('notification:new',n);return n;}
app.get('/api/health',(_req,res)=>res.json({ok:true,service:'MediXa + Smart Glove API'}));

// Auth: session token is held in an HttpOnly cookie, not browser storage.
app.post('/api/auth/register',asyncRoute(async(req,res)=>{
 const {name,email,phone,password,role,patientName,patientCode,specialization,qualification,registrationNumber,hospitalName,hospitalAddress}=req.body;
 if(!name?.trim()||!email||!password||String(password).length<8||!['patient','caregiver','doctor','hospitalAdmin'].includes(role))return res.status(400).json({message:'Enter required details and a password of at least 8 characters.'});
 const normalizedEmail=String(email).trim().toLowerCase();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail))return res.status(400).json({message:'Enter a valid email address containing @.'});
 if(!/^\d{10}$/.test(String(phone||'')))return res.status(400).json({message:'Phone number must contain exactly 10 digits.'});if(await User.exists({email:normalizedEmail}))return res.status(409).json({message:'Email already registered.'});
 // Caregivers register independently; patient linking happens later from Patient Search.
 let linkedPatient=null;
 if(role==='doctor'&&(!specialization||!qualification||!registrationNumber||!hospitalName?.trim()))return res.status(400).json({message:'Doctor specialization, qualification, registration number and registered hospital are required.'});
 const doctorHospital=role==='doctor'?await Hospital.findOne({name:String(hospitalName).trim(),status:'active'}):null;
 if(role==='doctor'&&!doctorHospital)return res.status(400).json({message:'The registered hospital was not found or is not yet active. Please enter the hospital name registered with MediXa.'});
 if(role==='hospitalAdmin'&&(!hospitalName||!hospitalAddress))return res.status(400).json({message:'Hospital name and address are required.'});
 const status=['doctor','hospitalAdmin'].includes(role)?'pending':'active';
 const user=await User.create({name:name.trim(),email:normalizedEmail,phone,passwordHash:await bcrypt.hash(password,12),role,status,profile:{specialization,qualification,registrationNumber,hospitalName,hospitalAddress}});
 if(role==='patient'){try{await createPatientProfile(user._id)}catch(e){await User.deleteOne({_id:user._id});throw e}}
 if(role==='hospitalAdmin')await Hospital.create({name:hospitalName,address:hospitalAddress,admin:user._id,status:'pending'});
 if(role==='doctor'&&doctorHospital)await HospitalMembership.create({hospital:doctorHospital._id,user:user._id,role:'doctor',status:'pending'});
 if(status!=='active')return res.status(201).json({pending:true,message:'Registration received. Your account requires verification before sign-in.'});
 const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:process.env.SESSION_TTL||'12h'});res.cookie('medixa_session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',maxAge:12*60*60*1000});res.status(201).json({user:publicUser(user)});
}));
app.post('/api/auth/login',asyncRoute(async(req,res)=>{const email=String(req.body.email||'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return res.status(400).json({message:'Enter a valid email address containing @.'});const user=await User.findOne({email});if(!user||!(await bcrypt.compare(req.body.password||'',user.passwordHash)))return res.status(401).json({message:'Invalid email or password.'});if(user.status!=='active')return res.status(403).json({message:'Your account is awaiting verification or is suspended.'});const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:process.env.SESSION_TTL||'12h'});res.cookie('medixa_session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',maxAge:12*60*60*1000});res.json({user:publicUser(user)});}));
app.post('/api/auth/logout',(req,res)=>{res.clearCookie('medixa_session',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax'});res.json({ok:true})});
app.get('/api/auth/me',auth,(req,res)=>res.json({user:publicUser(req.user)}));
app.post('/api/profile/photo',auth,(req,res,next)=>imageUpload.single('photo')(req,res,err=>{if(err)return res.status(400).json({message:err.code==='LIMIT_FILE_SIZE'?'Image must be 5 MB or smaller.':'Choose a JPG, PNG, WEBP or GIF image.'});next()}),asyncRoute(async(req,res)=>{if(!req.file)return res.status(400).json({message:'Choose an image first.'});const profile={...(req.user.profile||{}),profilePicture:`/uploads/${req.file.filename}`};const user=await User.findByIdAndUpdate(req.user._id,{profile},{new:true});res.json({user:publicUser(user)});}));
app.delete('/api/profile/photo',auth,asyncRoute(async(req,res)=>{const current=req.user.profile?.profilePicture;if(current&&current.startsWith('/uploads/')){const file=path.join(uploadRoot,path.basename(current));fs.promises.unlink(file).catch(()=>{});}const profile={...(req.user.profile||{})};delete profile.profilePicture;const user=await User.findByIdAndUpdate(req.user._id,{profile},{new:true});res.json({user:publicUser(user)});}));



// Public SmartHand homepage image; only an authenticated hospital administrator can replace it.
app.get('/api/site/smarthand-image',asyncRoute(async(_req,res)=>{
 const asset=await SiteAsset.findOne({key:'smarthand-image'}).lean();
 res.json({url:asset?.url||''});
}));
app.post('/api/site/smarthand-image',auth,allow('hospitalAdmin'),(req,res,next)=>imageUpload.single('image')(req,res,err=>{
 if(err)return res.status(400).json({message:err.code==='LIMIT_FILE_SIZE'?'Image must be 5 MB or smaller.':'Choose a JPG, PNG or WEBP image.'});next();
}),asyncRoute(async(req,res)=>{
 if(!req.file)return res.status(400).json({message:'Choose an image first.'});
 const url=`/uploads/${req.file.filename}`;
 const asset=await SiteAsset.findOneAndUpdate({key:'smarthand-image'},{url,updatedBy:req.user._id},{upsert:true,new:true});
 res.json({url:asset.url});
}));

// Editable account fields. Role and permanent patient code are never accepted from the client.
app.patch('/api/profile',auth,asyncRoute(async(req,res)=>{
 const allowed=['name','phone','dateOfBirth','height','weight','bloodGroup','gender','address','specialization','qualification','registrationNumber','hospitalName','hospitalAddress'];
 const body=req.body||{};const updates={};
 for(const key of allowed)if(body[key]!==undefined)updates[key]=body[key];
 if(updates.name!==undefined&&!String(updates.name).trim())return res.status(400).json({message:'Name cannot be empty.'});
 if(updates.phone!==undefined&&!/^\d{10}$/.test(String(updates.phone)))return res.status(400).json({message:'Phone number must contain exactly 10 digits.'});
 const profile={...(req.user.profile||{})};
 for(const key of ['dateOfBirth','height','weight','bloodGroup','gender','address','specialization','qualification','registrationNumber','hospitalName','hospitalAddress'])if(updates[key]!==undefined)profile[key]=updates[key]===''?null:updates[key];
 const user=await User.findByIdAndUpdate(req.user._id,{...(updates.name!==undefined?{name:String(updates.name).trim()}:{}),...(updates.phone!==undefined?{phone:updates.phone}:{}),profile},{new:true});
 if(req.user.role==='patient'){
  const patientUpdates={};
  for(const key of ['dateOfBirth','height','weight','bloodGroup','gender'])if(updates[key]!==undefined)patientUpdates[key]=updates[key]===''?null:updates[key];
  if(Object.keys(patientUpdates).length)await PatientProfile.findOneAndUpdate({user:req.user._id},patientUpdates,{new:true});
 }
 res.json({user:publicUser(user)});
}));

app.get('/api/doctors',auth,asyncRoute(async(req,res)=>{
 const doctors=await User.find({role:'doctor',status:'active'}).select('name email phone profile').sort({name:1}).lean();
 res.json({doctors});
}));

app.post('/api/appointments',auth,asyncRoute(async(req,res)=>{
 if(!['patient','caregiver'].includes(req.user.role))return res.status(403).json({message:'Only patients and caregivers can request appointments.'});
 const {doctorId,patientId,requestedDate,notes=''}=req.body||{};
 if(!mongoose.isValidObjectId(doctorId)||!requestedDate)return res.status(400).json({message:'Select a doctor and appointment date.'});
 const date=new Date(requestedDate);if(Number.isNaN(date.getTime())||date.setHours(0,0,0,0)<new Date().setHours(0,0,0,0))return res.status(400).json({message:'Choose today or a future date.'});
 const doctor=await User.findOne({_id:doctorId,role:'doctor',status:'active'});if(!doctor)return res.status(404).json({message:'Doctor is not available.'});
 let patient=req.user;
 if(req.user.role==='caregiver'){
  if(!mongoose.isValidObjectId(patientId))return res.status(400).json({message:'Select an authorized patient.'});
  const relation=await Relationship.findOne({user:req.user._id,patient:patientId,role:'caregiver',status:'approved'});
  if(!relation)return res.status(403).json({message:'You can only book for a patient who has authorized your access.'});
  patient=await User.findById(patientId);if(!patient)return res.status(404).json({message:'Patient not found.'});
 }
 const duplicate=await Appointment.findOne({doctor:doctor._id,patient:patient._id,requestedDate:{$gte:new Date(date).setHours(0,0,0,0),$lt:new Date(date).setHours(23,59,59,999)},status:{$in:['pending','confirmed']}});
 if(duplicate)return res.status(409).json({message:'An active appointment request already exists for this doctor and date.'});
 const appointment=await Appointment.create({patient:patient._id,doctor:doctor._id,requestedBy:req.user._id,requestedDate:new Date(requestedDate),notes:String(notes).slice(0,1000)});
 await notify(doctor._id,'New appointment request',`${req.user.name} requested an appointment for ${patient.name} on ${new Date(requestedDate).toLocaleDateString()}.`,patient._id);
 res.status(201).json({appointment});
}));

app.get('/api/appointments',auth,asyncRoute(async(req,res)=>{
 let filter={};
 if(req.user.role==='doctor')filter={doctor:req.user._id};
 else if(req.user.role==='patient')filter={patient:req.user._id};
 else if(req.user.role==='caregiver'){
  const links=await Relationship.find({user:req.user._id,role:'caregiver',status:'approved'}).select('patient');
  filter={patient:{$in:links.map(x=>x.patient)}};
 }else{
  const hospital=await Hospital.findOne({admin:req.user._id});
  const memberships=hospital?await HospitalMembership.find({hospital:hospital._id,role:'doctor'}).select('user'):[];
  filter={doctor:{$in:memberships.map(x=>x.user)}};
 }
 const appointments=await Appointment.find(filter).populate('patient','name email phone profile role').populate('doctor','name email profile role').populate('requestedBy','name role').sort({requestedDate:-1,createdAt:-1}).lean();
 const pids=appointments.map(a=>a.patient?._id).filter(Boolean);const profiles=await PatientProfile.find({user:{$in:pids}}).select('user patientCode').lean();
 for(const a of appointments)if(a.patient)a.patient.patientCode=profiles.find(p=>String(p.user)===String(a.patient._id))?.patientCode||'';
 res.json({appointments});
}));

app.patch('/api/appointments/:id/confirm',auth,allow('doctor'),asyncRoute(async(req,res)=>{
 if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({message:'Invalid appointment.'});
 const {appointmentTime}=req.body||{};if(!/^([01]\\d|2[0-3]):[0-5]\\d$/.test(String(appointmentTime||'')))return res.status(400).json({message:'Enter a valid appointment time.'});
 const pending=await Appointment.findOne({_id:req.params.id,doctor:req.user._id,status:'pending'});
 if(!pending)return res.status(404).json({message:'Pending appointment not found.'});
 const dayStart=new Date(pending.requestedDate);dayStart.setHours(0,0,0,0);const dayEnd=new Date(dayStart);dayEnd.setDate(dayEnd.getDate()+1);
 const timeConflict=await Appointment.exists({doctor:req.user._id,requestedDate:{$gte:dayStart,$lt:dayEnd},appointmentTime,status:'confirmed',_id:{$ne:pending._id}});
 if(timeConflict)return res.status(409).json({message:'This time is already assigned to another appointment on that date.'});
 const appointment=await Appointment.findOneAndUpdate({_id:req.params.id,doctor:req.user._id,status:'pending'},{status:'confirmed',appointmentTime,confirmedAt:new Date()},{new:true}).populate('patient','name').populate('doctor','name');
 if(!appointment)return res.status(404).json({message:'Pending appointment not found.'});
 await notify(appointment.requestedBy,'Appointment confirmed',`Dr. ${req.user.name} confirmed your appointment for ${new Date(appointment.requestedDate).toLocaleDateString()} at ${appointmentTime}.`,appointment.patient._id);
 if(String(appointment.requestedBy)!==String(appointment.patient._id))await notify(appointment.patient._id,'Appointment confirmed',`Dr. ${req.user.name} confirmed your appointment for ${new Date(appointment.requestedDate).toLocaleDateString()} at ${appointmentTime}.`,appointment.patient._id);
 res.json({appointment});
}));
app.patch('/api/appointments/:id/decline',auth,allow('doctor'),asyncRoute(async(req,res)=>{
 const appointment=await Appointment.findOneAndUpdate({_id:req.params.id,doctor:req.user._id,status:'pending'},{status:'declined'},{new:true}).populate('patient','name');
 if(!appointment)return res.status(404).json({message:'Pending appointment not found.'});
 await notify(appointment.requestedBy,'Appointment declined',`Dr. ${req.user.name} declined your appointment request for ${new Date(appointment.requestedDate).toLocaleDateString()}.`,appointment.patient._id);
 if(String(appointment.requestedBy)!==String(appointment.patient._id))await notify(appointment.patient._id,'Appointment declined',`Dr. ${req.user.name} declined the appointment request.`,appointment.patient._id);
 res.json({appointment});
}));
app.get('/api/appointments/:id/receipt',auth,asyncRoute(async(req,res)=>{
 const a=await Appointment.findById(req.params.id).populate('patient','name email profile').populate('doctor','name email profile');const patientProfile=a?await PatientProfile.findOne({user:a.patient._id}).lean():null;
 if(!a||a.status!=='confirmed')return res.status(404).json({message:'Confirmed appointment receipt not found.'});
 let authorized=String(a.patient._id)===String(req.user._id)||String(a.requestedBy)===String(req.user._id);
 if(req.user.role==='hospitalAdmin'){const h=await Hospital.findOne({admin:req.user._id});authorized=!!h&&!!a.doctor?.profile?.hospitalName&&a.doctor.profile.hospitalName===h.name;}
 if(!authorized)return res.status(403).json({message:'You are not authorized to download this receipt.'});
 res.setHeader('Content-Type','application/pdf');res.setHeader('Content-Disposition',`attachment; filename="MediXa-Appointment-${a._id}.pdf"`);
 const doc=new PDFDocument({margin:48});doc.pipe(res);doc.fontSize(25).fillColor('#2563eb').text('MediXa');doc.moveDown(.4).fontSize(18).fillColor('#172033').text('Appointment Confirmation Receipt');doc.moveDown();
 doc.fontSize(11).fillColor('#333').text(`Receipt No: ${a._id}`).text(`Booking date: ${a.createdAt.toLocaleString()}`).text(`Status: ${a.status.toUpperCase()}`).moveDown();
 doc.fontSize(14).fillColor('#2563eb').text('Patient Information');doc.fontSize(11).fillColor('#333').text(`Name: ${a.patient.name}`).text(`Email: ${a.patient.email||'—'}`).text(`Permanent Patient Code: ${patientProfile?.patientCode||'—'}`).text(`Blood Group: ${patientProfile?.bloodGroup||'—'}`).text(`Height: ${patientProfile?.height||'—'} cm`).text(`Weight: ${patientProfile?.weight||'—'} kg`).moveDown();
 doc.fontSize(14).fillColor('#2563eb').text('Doctor Information');doc.fontSize(11).fillColor('#333').text(`Name: Dr. ${a.doctor.name}`).text(`Specialization: ${a.doctor.profile?.specialization||'—'}`).text(`Hospital: ${a.doctor.profile?.hospitalName||'—'}`).moveDown();
 doc.fontSize(14).fillColor('#2563eb').text('Appointment Information');doc.fontSize(11).fillColor('#333').text(`Date: ${a.requestedDate.toLocaleDateString()}`).text(`Time: ${a.appointmentTime}`).text(`Confirmed: ${a.confirmedAt?.toLocaleString()||'—'}`);doc.end();
}));

app.get('/api/dashboard',auth,asyncRoute(async(req,res)=>{
 const ids=await patientIdsFor(req.user);const base={};
 if(req.user.role==='patient'){base.patient=await PatientProfile.findOne({user:req.user._id}).lean();if(base.patient)base.patient.name=req.user.name;base.pendingRequests=await Relationship.find({patient:req.user._id,status:'pending'}).populate('user','name email role profile phone').lean();base.connections=await Relationship.find({patient:req.user._id,role:{$in:['doctor','caregiver']},status:{$in:['pending','approved']}}).populate('user','name email role profile phone').sort({createdAt:-1}).lean();}
 const filter={patient:{$in:ids}};
 const [gestures,readings,notifications,medicalRecords,prescriptions,clinicalNotes,devices]=await Promise.all([
  GestureRecord.find(filter).sort({receivedAt:-1}).limit(100).lean(),SensorReading.find(filter).sort({timestamp:-1}).limit(100).lean(),Notification.find({user:req.user._id}).sort({createdAt:-1}).limit(50).lean(),MedicalRecord.find(filter).sort({createdAt:-1}).limit(50).lean(),Prescription.find({patient:{$in:ids}}).populate('patient','name').populate('doctor','name').sort({createdAt:-1}).limit(50).lean(),ClinicalNote.find({patient:{$in:ids}}).populate('patient','name').populate('doctor','name').sort({createdAt:-1}).limit(50).lean(),['patient','hospitalAdmin'].includes(req.user.role)?Device.find({patient:{$in:ids}}).lean():Promise.resolve([])
 ]);
 base.gestures=gestures;base.readings=readings;base.notifications=notifications;base.medicalRecords=medicalRecords;base.prescriptions=prescriptions;base.clinicalNotes=clinicalNotes;
 if(['patient','caregiver'].includes(req.user.role))base.doctorDirectory=await User.find({role:'doctor',status:'active'}).select('name email phone profile').sort({name:1}).lean();
 if(['caregiver','doctor','hospitalAdmin'].includes(req.user.role)){const rels=await Relationship.find({user:req.user._id,status:'approved'}).populate('patient','name email').lean();const profs=await PatientProfile.find({user:{$in:rels.map(r=>r.patient?._id).filter(Boolean)}}).select('user patientCode').lean();base.patients=rels.map(r=>({_id:r.patient?._id,name:r.patient?.name,email:r.patient?.email,patientCode:profs.find(p=>String(p.user)===String(r.patient?._id))?.patientCode}));}
 if(req.user.role==='hospitalAdmin'){
  const h=await Hospital.findOne({admin:req.user._id});
  if(h){
   const rs=await Relationship.find({hospital:h._id,role:'hospitalAdmin',status:'approved'}).populate('patient','name email status profile').lean();
   const patientIds=rs.map(r=>r.patient?._id).filter(Boolean);
   const profs=await PatientProfile.find({user:{$in:patientIds}}).select('user patientCode').lean();
   base.patients=rs.map(r=>({_id:r.patient?._id,name:r.patient?.name,email:r.patient?.email,status:r.patient?.status,patientCode:profs.find(p=>String(p.user)===String(r.patient?._id))?.patientCode}));
   base.doctors=await HospitalMembership.find({hospital:h._id,role:'doctor'}).populate('user','name email phone profile status').lean();
   const caregiverRels=await Relationship.find({patient:{$in:patientIds},role:'caregiver',status:'approved'}).populate('user','name email phone status profile').lean();
   const caregiverMap=new Map();
   for(const r of caregiverRels){const id=String(r.user?._id||'');if(!id)continue;const current=caregiverMap.get(id)||{...r.user,patientCount:0};current.patientCount++;caregiverMap.set(id,current);}
   base.caregivers=[...caregiverMap.values()];
   const adminDevices=await Device.find({patient:{$in:patientIds}}).populate('patient','name').lean();
   base.adminDevices=adminDevices.map(d=>({...d,patientName:d.patient?.name||'Unassigned',connected:!!d.lastSeen&&Date.now()-new Date(d.lastSeen).getTime()<30000}));
   const adminGestures=await GestureRecord.find({patient:{$in:patientIds}}).populate('patient','name').sort({receivedAt:-1}).limit(200).lean();
   base.adminGestures=adminGestures.map(g=>({...g,patientCode:profs.find(p=>String(p.user)===String(g.patient?._id))?.patientCode}));
   const activeDoctors=base.doctors.filter(m=>m.user&&m.status==='approved'&&m.user.status==='active').length;
   const online=base.adminDevices.filter(d=>d.connected).length;
   base.adminStats={patients:patientIds.length,doctors:base.doctors.length,caregivers:base.caregivers.length,devices:base.adminDevices.length,devicesOnline:online,devicesOffline:base.adminDevices.length-online,pendingApprovals:base.doctors.filter(m=>m.status==='pending').length};
  }
 }
 // Device details are returned only to Patient and Hospital Admin dashboards.
 if(['patient','hospitalAdmin'].includes(req.user.role))base.devices=devices.map(d=>({...d,connected:!!d.lastSeen&&Date.now()-new Date(d.lastSeen).getTime()<30000}));
 base.reports=await Report.find({patient:{$in:ids}}).sort({generatedAt:-1}).limit(30).lean();
 res.json(base);
}));

app.post('/api/relationships/caregiver-link',auth,allow('caregiver'),asyncRoute(async(req,res)=>{const code=String(req.body.patientCode||'');if(!/^\d{4}$/.test(code))return res.status(400).json({message:'Enter a four-digit Patient Code.'});const profile=await PatientProfile.findOne({patientCode:code}).populate('user','name role status');if(!profile||profile.user?.role!=='patient'||profile.user.status!=='active')return res.status(404).json({message:'Patient Code not found.'});const existing=await Relationship.findOne({patient:profile.user._id,user:req.user._id,role:'caregiver'});if(existing)return res.status(409).json({message:existing.status==='approved'?'You are already linked with this patient.':`A linking request already exists (${existing.status}).`});const relationship=await Relationship.create({patient:profile.user._id,user:req.user._id,role:'caregiver',status:'pending',requestedBy:req.user._id});await notify(profile.user._id,'Caregiver access request',`${req.user.name} requested access to your patient information.`,profile.user._id);res.status(201).json({ok:true,relationship,status:'pending',message:'Patient access request submitted. The patient must approve it.'})}));
app.delete('/api/relationships/caregiver/:patientId/unlink',auth,allow('caregiver'),asyncRoute(async(req,res)=>{const rel=await Relationship.findOneAndDelete({patient:req.params.patientId,user:req.user._id,role:'caregiver',status:'approved'});if(!rel)return res.status(404).json({message:'Linked patient relationship not found.'});await Notification.deleteMany({user:req.user._id,relatedPatient:req.params.patientId});res.json({ok:true,message:'Patient unlinked successfully.'});}));
app.post('/api/relationships/doctor-request',auth,allow('doctor'),asyncRoute(async(req,res)=>{if(!/^\d{4}$/.test(String(req.body.patientCode||'')))return res.status(400).json({message:'Enter a four-digit Patient Code.'});const p=await PatientProfile.findOne({patientCode:req.body.patientCode}).populate('user');if(!p)return res.status(404).json({message:'Patient Code not found.'});const rel=await Relationship.findOneAndUpdate({patient:p.user._id,user:req.user._id,role:'doctor'},{$setOnInsert:{status:'pending',requestedBy:req.user._id}},{upsert:true,new:true,setDefaultsOnInsert:true});await notify(p.user._id,'Doctor access request',`${req.user.name} requested access to your records.`,p.user._id);res.status(201).json({relationship:rel,status:rel.status});}));
app.get('/api/relationships/pending',auth,allow('patient'),asyncRoute(async(req,res)=>{const rows=await Relationship.find({patient:req.user._id,status:'pending'}).populate('user','name email role');res.json(rows)}));
app.delete('/api/relationships/:id',auth,allow('patient'),asyncRoute(async(req,res)=>{const rel=await Relationship.findOneAndDelete({_id:req.params.id,patient:req.user._id,role:{$in:['doctor','caregiver']},status:'approved'}).populate('user','name role');if(!rel)return res.status(404).json({message:'Approved connection not found.'});await Notification.deleteMany({user:rel.user._id,relatedPatient:req.user._id});await notify(rel.user._id,'Patient access ended',`${req.user.name} has unlinked your ${rel.role} account.`,req.user._id);res.json({ok:true,message:'Connection removed successfully.'})}));
app.post('/api/relationships/:id/approve',auth,allow('patient'),asyncRoute(async(req,res)=>{const rel=await Relationship.findOne({_id:req.params.id,patient:req.user._id,status:'pending'});if(!rel)return res.status(404).json({message:'Pending access request not found.'});rel.status='approved';await rel.save();await notify(rel.user,'Patient access approved',`${req.user.name} approved your access request.`,req.user._id);res.json({ok:true})}));
app.post('/api/relationships/:id/reject',auth,allow('patient'),asyncRoute(async(req,res)=>{const rel=await Relationship.findOneAndUpdate({_id:req.params.id,patient:req.user._id,status:'pending'},{status:'rejected'});if(!rel)return res.status(404).json({message:'Pending request not found.'});res.json({ok:true})}));
app.post('/api/hospital/doctors/:doctorId/approve',auth,allow('hospitalAdmin'),asyncRoute(async(req,res)=>{const h=await Hospital.findOne({admin:req.user._id,status:'active'});if(!h)return res.status(403).json({message:'Hospital account is not active.'});const membership=await HospitalMembership.findOne({hospital:h._id,user:req.params.doctorId,role:'doctor'});if(!membership)return res.status(404).json({message:'Doctor is not registered with your hospital.'});membership.status='approved';await membership.save();const doctor=await User.findByIdAndUpdate(req.params.doctorId,{status:'active'},{new:true});res.json({ok:true,doctor:doctor?publicUser(doctor):null})}));
app.post('/api/hospital/patients/link',auth,allow('hospitalAdmin'),asyncRoute(async(req,res)=>{const {patientCode}=req.body;if(!/^\d{4}$/.test(String(patientCode||'')))return res.status(400).json({message:'Enter a four-digit Patient Code.'});const patient=await PatientProfile.findOne({patientCode}).populate('user');if(!patient)return res.status(404).json({message:'Patient Code not found.'});const hospital=await Hospital.findOne({admin:req.user._id,status:'active'});if(!hospital)return res.status(403).json({message:'Hospital account is not approved.'});const rel=await Relationship.findOneAndUpdate({patient:patient.user._id,user:req.user._id,role:'hospitalAdmin'},{$set:{status:'approved',hospital:hospital._id},$setOnInsert:{requestedBy:req.user._id}},{upsert:true,new:true});await notify(patient.user._id,'Hospital linked',`${hospital.name} linked your patient profile.`,patient.user._id);res.status(201).json({ok:true,relationship:rel})}));
app.post('/api/hospital/devices/assign',auth,allow('hospitalAdmin'),asyncRoute(async(req,res)=>{
 const {deviceId,patientCode}=req.body;
 if(!String(deviceId||'').trim()||!/^\d{4}$/.test(String(patientCode||'')))return res.status(400).json({message:'Device ID and four-digit Patient Code are required.'});
 const hospital=await Hospital.findOne({admin:req.user._id,status:'active'});
 if(!hospital)return res.status(403).json({message:'Hospital account is not active.'});
 const profile=await PatientProfile.findOne({patientCode}).populate('user','name role status');
 if(!profile||profile.user?.role!=='patient'||profile.user.status!=='active')return res.status(404).json({message:'Active patient not found.'});
 const linked=await Relationship.exists({patient:profile.user._id,user:req.user._id,role:'hospitalAdmin',hospital:hospital._id,status:'approved'});
 if(!linked)return res.status(403).json({message:'Link the patient to your hospital before assigning a device.'});
 const existing=await Device.findOne({deviceId:String(deviceId).trim()});
 if(existing&&String(existing.patient)!==String(profile.user._id)){
  const oldLink=await Relationship.exists({patient:existing.patient,user:req.user._id,role:'hospitalAdmin',hospital:hospital._id,status:'approved'});
  if(!oldLink)return res.status(403).json({message:'This device is assigned outside your hospital.'});
 }
 const device=await Device.findOneAndUpdate({deviceId:String(deviceId).trim()},{$set:{patient:profile.user._id,connected:false,wifiConnected:false}},{upsert:true,new:true});
 res.status(201).json({ok:true,device});
}));
app.post('/api/hospital/assignments',auth,allow('hospitalAdmin'),asyncRoute(async(req,res)=>{
 const {patientCode,email,role}=req.body;
 if(!/^\d{4}$/.test(String(patientCode||'')))return res.status(400).json({message:'Enter a four-digit Patient Code.'});
 if(!['doctor','caregiver'].includes(role)||!String(email||'').trim())return res.status(400).json({message:'Choose a doctor or caregiver and enter their email.'});
 const hospital=await Hospital.findOne({admin:req.user._id,status:'active'});
 if(!hospital)return res.status(403).json({message:'Hospital account is not active.'});
 const profile=await PatientProfile.findOne({patientCode}).populate('user','name role status');
 if(!profile||profile.user?.role!=='patient'||profile.user.status!=='active')return res.status(404).json({message:'Active patient not found for that Patient Code.'});
 const patientLink=await Relationship.findOne({patient:profile.user._id,user:req.user._id,role:'hospitalAdmin',hospital:hospital._id,status:'approved'});
 if(!patientLink)return res.status(403).json({message:'Link this patient to the hospital before assigning staff.'});
 const target=await User.findOne({email:String(email).trim().toLowerCase(),role,status:'active'});
 if(!target)return res.status(404).json({message:`No active ${role} account found for that email.`});
 if(role==='doctor'){
  await HospitalMembership.findOneAndUpdate({hospital:hospital._id,user:target._id,role:'doctor'},{$set:{status:'approved'},$setOnInsert:{hospital:hospital._id,user:target._id,role:'doctor'}},{upsert:true,new:true,setDefaultsOnInsert:true});
 }
 const relationship=await Relationship.findOneAndUpdate({patient:profile.user._id,user:target._id,role},{$set:{status:'approved',hospital:hospital._id,requestedBy:req.user._id}},{upsert:true,new:true,setDefaultsOnInsert:true});
 await notify(target._id,'Patient assignment',`${profile.user.name} was assigned to you by ${hospital.name}.`,profile.user._id);
 res.status(201).json({ok:true,relationship});
}));
app.delete('/api/doctor/patients/:patientId/unlink',auth,allow('doctor'),asyncRoute(async(req,res)=>{const rel=await Relationship.findOneAndDelete({patient:req.params.patientId,user:req.user._id,role:'doctor',status:'approved'});if(!rel)return res.status(404).json({message:'Linked patient relationship not found.'});await notify(req.params.patientId,'Doctor unlinked',`${req.user.name} has ended access to your patient profile.`,req.params.patientId);res.json({ok:true,message:'Patient unlinked successfully.'})}));
app.delete('/api/hospital/patients/:patientId',auth,allow('hospitalAdmin'),asyncRoute(async(req,res)=>{const hospital=await Hospital.findOne({admin:req.user._id,status:'active'});if(!hospital)return res.status(403).json({message:'Hospital account is not active.'});const link=await Relationship.findOne({patient:req.params.patientId,user:req.user._id,role:'hospitalAdmin',hospital:hospital._id,status:'approved'});if(!link)return res.status(404).json({message:'Patient is not linked to this hospital.'});await Relationship.deleteMany({patient:req.params.patientId,hospital:hospital._id});await Relationship.deleteOne({_id:link._id});res.json({ok:true,message:'Patient removed from this hospital. The patient account and records remain intact.'})}));
app.delete('/api/hospital/caregivers/:caregiverId',auth,allow('hospitalAdmin'),asyncRoute(async(req,res)=>{const hospital=await Hospital.findOne({admin:req.user._id,status:'active'});if(!hospital)return res.status(403).json({message:'Hospital account is not active.'});if(!mongoose.isValidObjectId(req.params.caregiverId))return res.status(400).json({message:'Invalid caregiver account.'});const hospitalPatientLinks=await Relationship.find({user:req.user._id,role:'hospitalAdmin',hospital:hospital._id,status:'approved'}).select('patient');const patientIds=hospitalPatientLinks.map(r=>r.patient);if(!patientIds.length)return res.status(404).json({message:'This hospital has no linked patients.'});const removed=await Relationship.deleteMany({user:req.params.caregiverId,role:'caregiver',patient:{$in:patientIds},status:{$in:['pending','approved','rejected']}});if(!removed.deletedCount)return res.status(404).json({message:'Caregiver has no relationship with patients linked to this hospital.'});await notify(req.params.caregiverId,'Hospital caregiver access removed',`Your caregiver links to patients managed by ${hospital.name} were removed by the hospital administrator.`);res.json({ok:true,removed:removed.deletedCount,message:'Caregiver removed from this hospital. Their account and relationships outside this hospital remain intact.'})}));
app.delete('/api/hospital/doctors/:doctorId',auth,allow('hospitalAdmin'),asyncRoute(async(req,res)=>{const hospital=await Hospital.findOne({admin:req.user._id,status:'active'});if(!hospital)return res.status(403).json({message:'Hospital account is not active.'});const membership=await HospitalMembership.findOneAndDelete({hospital:hospital._id,user:req.params.doctorId,role:'doctor'});if(!membership)return res.status(404).json({message:'Doctor is not registered with this hospital.'});await Relationship.deleteMany({user:req.params.doctorId,hospital:hospital._id,role:'doctor'});res.json({ok:true,message:'Doctor removed from this hospital. Their account and other patient relationships remain intact.'})}));
app.get('/api/patients/search/:code',auth,allow('doctor','hospitalAdmin'),asyncRoute(async(req,res)=>{if(!/^\d{4}$/.test(req.params.code))return res.status(400).json({message:'Invalid Patient Code.'});const p=await PatientProfile.findOne({patientCode:req.params.code}).populate('user','name role');if(!p)return res.status(404).json({message:'Patient not found.'});res.json({name:p.user.name,patientCode:p.patientCode,relationshipRequired:true})}));
app.post('/api/patients/:patientId/medical-records',auth,allow('doctor'),asyncRoute(async(req,res)=>{if(!await canAccessPatient(req.user,req.params.patientId))return res.status(403).json({message:'Patient access is not approved.'});const record=await MedicalRecord.create({patient:req.params.patientId,title:req.body.title,type:req.body.type,description:req.body.description,createdBy:req.user._id});await notify(req.params.patientId,'New medical record',`A new record was added: ${record.title}`,req.params.patientId);res.status(201).json(record)}));
app.post('/api/patients/:patientId/prescriptions',auth,allow('doctor'),(req,res,next)=>documentUpload.single('file')(req,res,err=>{if(err)return res.status(400).json({message:err.code==='LIMIT_FILE_SIZE'?'Document must be 10 MB or smaller.':'Upload a PDF, JPG or PNG file.'});next()}),asyncRoute(async(req,res)=>{if(!await canAccessPatient(req.user,req.params.patientId))return res.status(403).json({message:'Patient access is not approved.'});if(!req.file&&!String(req.body.instructions||'').trim())return res.status(400).json({message:'Write prescription details or upload a PDF/image.'});const p=await Prescription.create({patient:req.params.patientId,doctor:req.user._id,doctorName:req.user.name,title:req.body.title||req.file?.originalname||'Prescription',instructions:req.body.instructions||'',filePath:req.file?req.file.filename:undefined,fileName:req.file?.originalname,mimeType:req.file?.mimetype});await notify(req.params.patientId,'New prescription','A doctor added a prescription.',req.params.patientId);res.status(201).json(p)}));
app.get('/api/prescriptions/:id/download',auth,asyncRoute(async(req,res)=>{const p=await Prescription.findById(req.params.id).populate('doctor','name').populate('patient','name');if(!p||!await canAccessPatient(req.user,p.patient?._id||p.patient))return res.status(404).json({message:'Prescription not found or access denied.'});if(p.filePath&&!fs.existsSync(path.join(privateUploadRoot,path.basename(p.filePath))))return res.status(404).json({message:'The uploaded document is no longer available.'});await sendAttributedPdf(res,{filePath:p.filePath,fileName:p.fileName||'Prescription',mimeType:p.mimeType,title:p.title||'Prescription',patientName:p.patient?.name,doctorName:p.doctor?.name||p.doctorName,body:p.instructions,createdAt:p.createdAt})}));

app.get('/api/clinical-notes/:id/download',auth,asyncRoute(async(req,res)=>{const n=await ClinicalNote.findById(req.params.id).populate('doctor','name').populate('patient','name');if(!n||!await canAccessPatient(req.user,n.patient?._id||n.patient))return res.status(404).json({message:'Clinical note not found or access denied.'});if(n.filePath&&!fs.existsSync(path.join(privateUploadRoot,path.basename(n.filePath))))return res.status(404).json({message:'The uploaded document is no longer available.'});await sendAttributedPdf(res,{filePath:n.filePath,fileName:n.fileName||'Clinical-Note',mimeType:n.mimeType,title:'Clinical Note',patientName:n.patient?.name,doctorName:n.doctor?.name||n.doctorName,body:n.note,createdAt:n.createdAt})}));

app.post('/api/patients/:patientId/clinical-notes',auth,allow('doctor'),(req,res,next)=>documentUpload.single('file')(req,res,err=>{if(err)return res.status(400).json({message:err.code==='LIMIT_FILE_SIZE'?'Document must be 10 MB or smaller.':'Upload a PDF, JPG or PNG file.'});next()}),asyncRoute(async(req,res)=>{if(!await canAccessPatient(req.user,req.params.patientId))return res.status(403).json({message:'Patient access is not approved.'});if(!String(req.body.note||'').trim()&&!req.file)return res.status(400).json({message:'Write clinical notes or upload a PDF/image.'});const n=await ClinicalNote.create({patient:req.params.patientId,doctor:req.user._id,doctorName:req.user.name,note:req.body.note||'',filePath:req.file?req.file.filename:undefined,fileName:req.file?.originalname,mimeType:req.file?.mimetype});res.status(201).json(n)}));
app.post('/api/patients/:patientId/readings/manual',auth,allow('doctor'),asyncRoute(async(req,res)=>{if(!await canAccessPatient(req.user,req.params.patientId))return res.status(403).json({message:'Patient access is not approved.'});const {type,value,unit}=req.body;if(!type||value===undefined)return res.status(400).json({message:'Reading type and value are required.'});const r=await SensorReading.create({patient:req.params.patientId,type,value,unit,source:'manual'});for(const id of await authorizedUserIds(req.params.patientId))io.to(id).emit('sensors:new',r);res.status(201).json(r)}));

// Patient-owned device registration. Device secret is provisioned separately by the hardware developer.
app.post('/api/devices/register',auth,allow('patient'),asyncRoute(async(req,res)=>{const {deviceId}=req.body;if(!deviceId)return res.status(400).json({message:'Device ID is required.'});const d=await Device.findOneAndUpdate({deviceId},{patient:req.user._id,connected:false,wifiConnected:false},{upsert:true,new:true});res.status(201).json(d)}));
app.post('/api/device/heartbeat',deviceAuth,asyncRoute(async(req,res)=>{const d=await Device.findOne({deviceId:req.body.deviceId});if(!d)return res.status(404).json({message:'Device is not registered to a patient.'});d.connected=true;d.wifiConnected=req.body.wifiConnected===false?false:true;d.lastSeen=new Date();await d.save();for(const id of await authorizedUserIds(d.patient))io.to(id).emit('device:status',{deviceId:d.deviceId,lastSeen:d.lastSeen,connected:true,wifiConnected:d.wifiConnected});res.json({ok:true,lastSeen:d.lastSeen})}));
app.post('/api/device/gesture',deviceAuth,asyncRoute(async(req,res)=>{const {deviceId,gesture,pressure,deviceTimestamp,eventId}=req.body;const d=await Device.findOne({deviceId});if(!d)return res.status(404).json({message:'Device is not registered.'});if(!map[gesture])return res.status(400).json({message:'Gesture key is not present in the original Smart Glove mapping.'});if(eventId&&await GestureRecord.exists({eventId}))return res.status(200).json({ok:true,duplicate:true});const [finger,message]=map[gesture];const evt=await GestureRecord.create({patient:d.patient,deviceId,finger,gesture,message,pressure:Number.isFinite(Number(pressure))?Number(pressure):undefined,deviceTimestamp:deviceTimestamp?new Date(deviceTimestamp):undefined,eventId,source:'device',demo:false});d.connected=true;d.lastSeen=new Date();await d.save();for(const id of await authorizedUserIds(d.patient))io.to(id).emit('gesture:new',evt);await Promise.all((await authorizedUserIds(d.patient)).map(id=>notify(id,'New gesture received',message,d.patient)));res.status(201).json({ok:true,event:evt})}));
app.post('/api/device/sensors',deviceAuth,asyncRoute(async(req,res)=>{const {deviceId,readings,heartRate,motion,pressureReadings}=req.body;const d=await Device.findOne({deviceId});if(!d)return res.status(404).json({message:'Device is not registered.'});const inputs=Array.isArray(readings)?[...readings]:[];if(heartRate!==undefined&&heartRate!==null&&Number.isFinite(Number(heartRate))&&Number(heartRate)>0)inputs.push({type:'heartRate',value:Number(heartRate),unit:'bpm'});if(motion&&typeof motion==='object')inputs.push({type:'motion',value:motion,unit:'sensor payload'});if(pressureReadings&&typeof pressureReadings==='object')for(const [finger,value] of Object.entries(pressureReadings))if(Number.isFinite(Number(value)))inputs.push({type:`pressure:${finger}`,value:Number(value),unit:'ADC counts'});if(!inputs.length)return res.status(400).json({message:'No supported sensor readings were supplied.'});const docs=[];for(const x of inputs){if(!x.type||x.value===undefined||x.value===null)continue;docs.push({patient:d.patient,type:String(x.type),value:x.value,unit:x.unit||'',source:'device',deviceId,timestamp:x.timestamp?new Date(x.timestamp):new Date()})}if(!docs.length)return res.status(400).json({message:'No valid sensor readings.'});const saved=await SensorReading.insertMany(docs);d.connected=true;d.lastSeen=new Date();await d.save();for(const id of await authorizedUserIds(d.patient))io.to(id).emit('sensors:new',saved);res.status(201).json({ok:true,readings:saved})}));
app.get('/api/device/:deviceId/status',auth,asyncRoute(async(req,res)=>{if(!['patient','hospitalAdmin'].includes(req.user.role))return res.status(403).json({message:'Device information is not available for this role.'});const d=await Device.findOne({deviceId:req.params.deviceId});if(!d||!await canAccessPatient(req.user,d.patient))return res.status(404).json({message:'Device not found.'});res.json({deviceId:d.deviceId,connected:!!d.lastSeen&&Date.now()-new Date(d.lastSeen).getTime()<30000,wifiConnected:d.wifiConnected,lastSeen:d.lastSeen||null})}));
// Clearly marked development-only test endpoint; it cannot create real sensor data.
app.post('/api/dev/test/gesture',auth,asyncRoute(async(req,res)=>{if(process.env.NODE_ENV==='production')return res.status(404).end();if(req.user.role!=='patient')return res.status(403).json({message:'Only a patient account may create a development test event.'});const gesture=req.body.gesture;if(!map[gesture])return res.status(400).json({message:'Unknown original gesture key.'});const [finger,message]=map[gesture];const evt=await GestureRecord.create({patient:req.user._id,finger,gesture,message,source:'development-test',demo:true});for(const id of await authorizedUserIds(req.user._id))io.to(id).emit('gesture:new',evt);res.status(201).json({ok:true,developmentTest:true,event:evt})}));

app.patch('/api/notifications/:id/read',auth,asyncRoute(async(req,res)=>{const n=await Notification.findOneAndUpdate({_id:req.params.id,user:req.user._id},{read:true},{new:true});if(!n)return res.status(404).json({message:'Notification not found.'});res.json(n)}));

app.get('/api/reports/:patientId/csv',auth,asyncRoute(async(req,res)=>{const patientId=req.params.patientId==='me'?req.user._id:req.params.patientId;if(!mongoose.isValidObjectId(patientId)||!await canAccessPatient(req.user,patientId))return res.status(403).json({message:'You are not authorized to download this report.'});const [patient,profile,readings,gestures,prescriptions,clinicalNotes,medicalRecords]=await Promise.all([User.findById(patientId).select('name email phone'),PatientProfile.findOne({user:patientId}),SensorReading.find({patient:patientId}).sort({timestamp:-1}).limit(1000).lean(),GestureRecord.find({patient:patientId}).sort({receivedAt:-1}).limit(1000).lean(),Prescription.find({patient:patientId}).populate('doctor','name').sort({createdAt:-1}).lean(),ClinicalNote.find({patient:patientId}).populate('doctor','name').sort({createdAt:-1}).lean(),MedicalRecord.find({patient:patientId}).populate('createdBy','name').sort({createdAt:-1}).lean()]);if(!patient)return res.status(404).json({message:'Patient not found.'});const esc=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const rows=[['Record Type','Patient Name','Patient Code','Reading/Gesture','Value/Message','Unit','Source','Date Time']];for(const r of readings){const value=typeof r.value==='object'?`${r.value.systolic??''}/${r.value.diastolic??''}`:r.value;rows.push(['Health',patient.name,profile?.patientCode||'',r.type,value,r.unit||'',r.source||'',new Date(r.timestamp).toISOString()]);}for(const g of gestures)rows.push(['Gesture',patient.name,profile?.patientCode||'',g.gesture,g.message,'',g.source||'',new Date(g.receivedAt||g.createdAt).toISOString()]);for(const r of prescriptions)rows.push(['Prescription',patient.name,profile?.patientCode||'',r.title||'Prescription',r.instructions||r.fileName||'', '',r.doctor?.name||'',new Date(r.createdAt).toISOString()]);for(const n of clinicalNotes)rows.push(['Clinical Note',patient.name,profile?.patientCode||'', 'Clinical Note',n.note,'',n.doctor?.name||'',new Date(n.createdAt).toISOString()]);for(const r of medicalRecords)rows.push(['Medical Record',patient.name,profile?.patientCode||'',r.title||r.type||'Record',r.description||'','','',new Date(r.createdAt).toISOString()]);const csv='\uFEFF'+rows.map(row=>row.map(esc).join(',')).join('\r\n');await Report.create({patient:patientId,requestedBy:req.user._id,format:'csv'});res.setHeader('Content-Type','text/csv; charset=utf-8');res.setHeader('Content-Disposition','attachment; filename="MediXa-health-records.csv"');res.send(csv)}));
app.get('/api/reports/:patientId',auth,asyncRoute(async(req,res)=>{const patientId=req.params.patientId==='me'?req.user._id:req.params.patientId;if(!mongoose.isValidObjectId(patientId)||!await canAccessPatient(req.user,patientId))return res.status(403).json({message:'You are not authorized to download this report.'});const patient=await User.findById(patientId).select('name email phone');if(!patient)return res.status(404).json({message:'Patient not found.'});const profile=await PatientProfile.findOne({user:patientId});const [readings,gestures,records,prescriptions,clinicalNotes]=await Promise.all([SensorReading.find({patient:patientId}).sort({timestamp:-1}).limit(200),GestureRecord.find({patient:patientId}).sort({receivedAt:-1}).limit(200),MedicalRecord.find({patient:patientId}).sort({createdAt:-1}).limit(100),Prescription.find({patient:patientId}).populate('doctor','name').sort({createdAt:-1}).limit(100),ClinicalNote.find({patient:patientId}).populate('doctor','name').sort({createdAt:-1}).limit(100)]);await Report.create({patient:patientId,requestedBy:req.user._id});res.setHeader('Content-Type','application/pdf');res.setHeader('Content-Disposition','attachment; filename="MediXa-health-report.pdf"');const doc=new PDFDocument({margin:48});doc.pipe(res);doc.fontSize(25).fillColor('#2563eb').text('MediXa');doc.moveDown(.3).fontSize(10).fillColor('#53657c').text('Patient Health & Communication Report');doc.moveDown();doc.fontSize(15).fillColor('#172033').text('Patient information');doc.fontSize(10).fillColor('#333').text(`Name: ${patient.name}`).text(`Patient Code: ${profile?.patientCode||'Not available'}`).text(`Email: ${patient.email}`).text(`Phone: ${patient.phone||'Not provided'}`).text(`Generated: ${new Date().toLocaleString()}`);doc.moveDown().fontSize(15).text('Health readings');doc.fontSize(9);if(!readings.length)doc.text('No health readings are available.');for(const r of readings)doc.text(`${r.type}: ${String(r.value)} ${r.unit||''} | ${r.source} | ${r.timestamp.toLocaleString()}`);doc.moveDown().fontSize(15).text('Gesture history');doc.fontSize(9);if(!gestures.length)doc.text('No gesture events are available.');for(const g of gestures)doc.text(`${g.gesture} — ${g.message} | ${g.source} | ${g.receivedAt.toLocaleString()}`);doc.moveDown().fontSize(15).text('Medical records');doc.fontSize(9);if(!records.length)doc.text('No medical records are available.');for(const r of records)doc.text(`${r.title||r.type||'Record'} — ${r.description||''} | ${r.createdAt.toLocaleString()}`);doc.moveDown().fontSize(15).text('Prescriptions');doc.fontSize(9);if(!prescriptions.length)doc.text('No prescriptions are available.');for(const r of prescriptions)doc.text(`${r.title||'Prescription'} — ${r.instructions||r.fileName||'Document'} | Doctor: ${r.doctor?.name||'—'} | ${r.createdAt.toLocaleString()}`);doc.moveDown().fontSize(15).text('Clinical notes');doc.fontSize(9);if(!clinicalNotes.length)doc.text('No clinical notes are available.');for(const n of clinicalNotes)doc.text(`${n.note} | Doctor: ${n.doctor?.name||'—'} | ${n.createdAt.toLocaleString()}`);doc.end()}));

// Socket rooms are assigned only after validating the HttpOnly session cookie.
io.use((socket,next)=>{try{const cookie=socket.handshake.headers.cookie||'';const match=cookie.match(/(?:^|;\s*)medixa_session=([^;]+)/);if(!match)throw new Error('Missing session');const payload=jwt.verify(decodeURIComponent(match[1]),process.env.JWT_SECRET);socket.userId=String(payload.id);next()}catch{next(new Error('Unauthorized'))}});
io.on('connection',socket=>socket.join(socket.userId));
app.use((err,req,res,_next)=>{console.error(err);if(err?.code===11000)return res.status(409).json({message:'A record with this unique value already exists.'});res.status(500).json({message:process.env.NODE_ENV==='production'?'An unexpected server error occurred.':err.message||'Server error'})});
const port=Number(process.env.PORT||5000);await connectDatabase();if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw new Error('Set a JWT_SECRET of at least 32 characters in backend/.env');server.listen(port,()=>console.log(`MediXa API listening at http://localhost:${port}`));
