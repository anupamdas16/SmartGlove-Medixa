import mongoose from 'mongoose';
const {Schema,model,models}=mongoose;
const userSchema=new Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,lowercase:true,trim:true,unique:true,index:true},phone:String,passwordHash:{type:String,required:true},role:{type:String,enum:['patient','caregiver','doctor','hospitalAdmin'],required:true},status:{type:String,enum:['active','pending','suspended'],default:'active'},profile:{type:Schema.Types.Mixed,default:{}}},{timestamps:true});
export const User=models.User||model('User',userSchema);
const patientSchema=new Schema({user:{type:Schema.Types.ObjectId,ref:'User',required:true,unique:true},patientCode:{type:String,required:true,unique:true,index:true,match:/^\d{4}$/},dateOfBirth:Date,gender:String,bloodGroup:String,height:Number,weight:Number},{timestamps:true});
export const PatientProfile=models.PatientProfile||model('PatientProfile',patientSchema);
const hospitalSchema=new Schema({name:{type:String,required:true},address:String,registrationNumber:String,admin:{type:Schema.Types.ObjectId,ref:'User'},status:{type:String,enum:['pending','active'],default:'pending'}},{timestamps:true});
export const Hospital=models.Hospital||model('Hospital',hospitalSchema);
const relationshipSchema=new Schema({patient:{type:Schema.Types.ObjectId,ref:'User',required:true},user:{type:Schema.Types.ObjectId,ref:'User',required:true},role:{type:String,enum:['caregiver','doctor','hospitalAdmin'],required:true},hospital:{type:Schema.Types.ObjectId,ref:'Hospital'},status:{type:String,enum:['pending','approved','rejected'],default:'pending'},requestedBy:{type:Schema.Types.ObjectId,ref:'User'}},{timestamps:true});
relationshipSchema.index({patient:1,user:1,role:1},{unique:true});
export const Relationship=models.Relationship||model('Relationship',relationshipSchema);
const gestureSchema=new Schema({patient:{type:Schema.Types.ObjectId,ref:'User',required:true,index:true},deviceId:String,finger:String,gesture:{type:String,required:true},message:{type:String,required:true},pressure:Number,source:{type:String,enum:['device','development-test'],default:'device'},demo:{type:Boolean,default:false},deviceTimestamp:Date,receivedAt:{type:Date,default:Date.now},eventId:String},{timestamps:true});
gestureSchema.index({patient:1,receivedAt:-1});
export const GestureRecord=models.GestureRecord||model('GestureRecord',gestureSchema);
const readingSchema=new Schema({patient:{type:Schema.Types.ObjectId,ref:'User',required:true,index:true},type:{type:String,required:true},value:Schema.Types.Mixed,unit:String,source:{type:String,enum:['device','manual','development-test'],required:true},demo:{type:Boolean,default:false},deviceId:String,timestamp:{type:Date,default:Date.now}},{timestamps:true});
export const SensorReading=models.SensorReading||model('SensorReading',readingSchema);
const deviceSchema=new Schema({patient:{type:Schema.Types.ObjectId,ref:'User',required:true},deviceId:{type:String,required:true,unique:true},connected:{type:Boolean,default:false},wifiConnected:{type:Boolean,default:false},lastSeen:Date,firmwareVersion:String},{timestamps:true});
export const Device=models.Device||model('Device',deviceSchema);
const recordSchema=new Schema({patient:{type:Schema.Types.ObjectId,ref:'User',required:true,index:true},title:String,type:String,description:String,createdBy:{type:Schema.Types.ObjectId,ref:'User'}},{timestamps:true});
export const MedicalRecord=models.MedicalRecord||model('MedicalRecord',recordSchema);
export const Prescription=models.Prescription||model('Prescription',new Schema({patient:{type:Schema.Types.ObjectId,ref:'User',required:true},doctor:{type:Schema.Types.ObjectId,ref:'User',required:true},doctorName:String,title:String,instructions:String,filePath:String,fileName:String,mimeType:String,status:{type:String,default:'active'}},{timestamps:true}));
export const ClinicalNote=models.ClinicalNote||model('ClinicalNote',new Schema({patient:{type:Schema.Types.ObjectId,ref:'User',required:true},doctor:{type:Schema.Types.ObjectId,ref:'User',required:true},doctorName:String,note:{type:String,default:''},filePath:String,fileName:String,mimeType:String},{timestamps:true}));
export const Notification=models.Notification||model('Notification',new Schema({user:{type:Schema.Types.ObjectId,ref:'User',required:true,index:true},title:String,message:String,read:{type:Boolean,default:false},relatedPatient:{type:Schema.Types.ObjectId,ref:'User'}},{timestamps:true}));

export const Report=models.Report||model('Report',new Schema({patient:{type:Schema.Types.ObjectId,ref:'User',required:true,index:true},requestedBy:{type:Schema.Types.ObjectId,ref:'User',required:true},generatedAt:{type:Date,default:Date.now},format:{type:String,default:'pdf'}},{timestamps:true}));

export const HospitalMembership=models.HospitalMembership||model('HospitalMembership',new Schema({hospital:{type:Schema.Types.ObjectId,ref:'Hospital',required:true,index:true},user:{type:Schema.Types.ObjectId,ref:'User',required:true},role:{type:String,enum:['doctor','caregiver'],required:true},status:{type:String,enum:['pending','approved','rejected'],default:'pending'}},{timestamps:true}));

const appointmentSchema=new Schema({
 patient:{type:Schema.Types.ObjectId,ref:'User',required:true,index:true},
 doctor:{type:Schema.Types.ObjectId,ref:'User',required:true,index:true},
 requestedBy:{type:Schema.Types.ObjectId,ref:'User',required:true},
 requestedDate:{type:Date,required:true},
 appointmentTime:{type:String,default:''},
 status:{type:String,enum:['pending','confirmed','declined','completed','cancelled'],default:'pending',index:true},
 notes:{type:String,default:''},
 confirmedAt:Date,
 hospital:{type:Schema.Types.ObjectId,ref:'Hospital'}
},{timestamps:true});
appointmentSchema.index({doctor:1,requestedDate:1,status:1});
export const Appointment=models.Appointment||model('Appointment',appointmentSchema);
export const SiteAsset=models.SiteAsset||model('SiteAsset',new Schema({
 key:{type:String,required:true,unique:true,index:true},
 url:{type:String,required:true},
 updatedBy:{type:Schema.Types.ObjectId,ref:'User'}
},{timestamps:true}));
