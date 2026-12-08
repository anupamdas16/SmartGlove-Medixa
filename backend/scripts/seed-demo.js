import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {
  User, PatientProfile, Hospital, Relationship, GestureRecord,
  SensorReading, MedicalRecord, Notification, HospitalMembership
} from '../models/index.js';
import { connectDatabase } from '../config/database.js';

const credentials = [
  { role:'patient', email:'patient@medixa.demo', password:'Patient@123', name:'John Doe', phone:'+91 98765 43210', avatar:'/demo-avatars/patient-john.png' },
  { role:'doctor', email:'doctor@medixa.demo', password:'Doctor@123', name:'Dr. Sarah Wilson', phone:'+91 98765 43211', avatar:'/demo-avatars/doctor-sarah.png', specialization:'Cardiology', qualification:'MBBS, MD (Cardiology)', registrationNumber:'DEMO-MCI-2048' },
  { role:'caregiver', email:'caregiver@medixa.demo', password:'Caregiver@123', name:'Anita Sharma', phone:'+91 98765 43212', avatar:'/demo-avatars/caregiver-anita.png', relationship:'Daughter' },
  { role:'hospitalAdmin', email:'admin@medixa.demo', password:'Admin@123', name:'Michael Anderson', phone:'+91 98765 43213', avatar:'/demo-avatars/admin-michael.png' },
  { role:'patient', email:'patient2@medixa.demo', password:'Patient2@123', name:'Maya Patel', phone:'+91 98765 43214', avatar:'/demo-avatars/patient-maya.png' }
];

async function upsertUser(item) {
  const passwordHash = await bcrypt.hash(item.password, 12);
  const {password, ...profile} = item;
  return User.findOneAndUpdate(
    {email:item.email},
    {$set:{name:item.name,email:item.email,phone:item.phone,role:item.role,status:'active',passwordHash,profile:{...profile,demo:true}}},
    {upsert:true,new:true,setDefaultsOnInsert:true}
  );
}
async function run(){
  await connectDatabase();
  const users={};
  for(const item of credentials) users[item.email]=await upsertUser(item);
  const john=users['patient@medixa.demo'], maya=users['patient2@medixa.demo'];
  async function ensureProfile(user,code,extra={}) {
    await PatientProfile.findOneAndUpdate({user:user._id},{$set:{patientCode:code,...extra}},{upsert:true,new:true,setDefaultsOnInsert:true});
  }
  await ensureProfile(john,'2041',{bloodGroup:'O+',gender:'Male',dateOfBirth:new Date('1994-04-12')});
  await ensureProfile(maya,'2042',{bloodGroup:'B+',gender:'Female',dateOfBirth:new Date('1989-09-22')});
  const hospitalAdmin=users['admin@medixa.demo'];
  let hospital=await Hospital.findOneAndUpdate({admin:hospitalAdmin._id},{$set:{name:'MediXa Demo Hospital',address:'Agartala, Tripura, India',registrationNumber:'MEDIXA-DEMO-01',status:'active'}},{upsert:true,new:true,setDefaultsOnInsert:true});
  const doctor=users['doctor@medixa.demo'], caregiver=users['caregiver@medixa.demo'];
  for(const patient of [john,maya]){
    await Relationship.findOneAndUpdate({patient:patient._id,user:doctor._id,role:'doctor'},{$set:{status:'approved',requestedBy:doctor._id}},{upsert:true,new:true,setDefaultsOnInsert:true});
    await Relationship.findOneAndUpdate({patient:patient._id,user:hospitalAdmin._id,role:'hospitalAdmin'},{$set:{status:'approved',hospital:hospital._id,requestedBy:hospitalAdmin._id}},{upsert:true,new:true,setDefaultsOnInsert:true});
  }
  await Relationship.findOneAndUpdate({patient:john._id,user:caregiver._id,role:'caregiver'},{$set:{status:'approved',requestedBy:caregiver._id}},{upsert:true,new:true,setDefaultsOnInsert:true});
  await HospitalMembership.findOneAndUpdate({hospital:hospital._id,user:doctor._id,role:'doctor'},{$set:{status:'approved'}},{upsert:true,new:true,setDefaultsOnInsert:true});
  const now=Date.now();
  for(const patient of [john,maya]){
    const readings=[];
    for(let day=6;day>=0;day--){
      const date=new Date(now-day*86400000);
      const offset=(6-day);
      const hr=patient._id.equals(john._id)?72+offset%5:76+offset%4;
      readings.push(
        {patient:patient._id,type:'heartRate',value:hr,unit:'bpm',source:'development-test',demo:true,timestamp:date},
        {patient:patient._id,type:'pulseRate',value:hr+3,unit:'/min',source:'development-test',demo:true,timestamp:new Date(date.getTime()+60000)},
        {patient:patient._id,type:'bloodPressure',value:{systolic:118+offset%4,diastolic:76+offset%3},unit:'mmHg',source:'development-test',demo:true,timestamp:new Date(date.getTime()+120000)},
        {patient:patient._id,type:'bloodSugar',value:92+offset%6,unit:'mg/dL',source:'development-test',demo:true,timestamp:new Date(date.getTime()+180000)}
      );
    }
    await SensorReading.deleteMany({patient:patient._id,demo:true});
    await SensorReading.insertMany(readings);
    await GestureRecord.deleteMany({patient:patient._id,demo:true});
    const keys=['INDEX','MIDDLE','RING','LITTLE','THUMB'];
    const messages=['I WANT TO EAT FOOD','I WANT WATER','I NEED MEDICINE','I NEED ASSISTANCE','I AM COMFORTABLE'];
    const fingers=['Index finger','Middle finger','Ring finger','Little finger','Thumb'];
    await GestureRecord.insertMany(keys.map((gesture,i)=>({patient:patient._id,gesture,message:messages[i],finger:fingers[i],source:'development-test',demo:true,receivedAt:new Date(now-i*180000)})));
    await MedicalRecord.deleteMany({patient:patient._id,description:/DEMO DATA/});
    await MedicalRecord.insertMany([
      {patient:patient._id,title:'Demo General Health Summary',type:'Health Summary',description:'DEMO DATA — Example health summary for interface demonstration.',createdBy:doctor._id},
      {patient:patient._id,title:'Demo Medication Note',type:'Clinical Note',description:'DEMO DATA — Example record only; not a prescription.',createdBy:doctor._id}
    ]);
    await Notification.deleteMany({user:patient._id,title:/Demo/});
    await Notification.create({user:patient._id,title:'Demo gesture notification',message:'DEMO DATA — Example gesture event received.',relatedPatient:patient._id});
  }
  console.log('MediXa demo accounts seeded successfully.');
  console.log(credentials.map(x=>`${x.role}: ${x.email} / ${x.password}`).join('\n'));
  await mongoose.disconnect();
}
run().catch(async e=>{console.error(e);await mongoose.disconnect();process.exit(1)});
