import {Relationship,PatientProfile,User} from '../models/index.js';
export async function patientIdsFor(user){
 if(user.role==='patient')return [user._id];
 const rels=await Relationship.find({user:user._id,status:'approved'}).select('patient');
 return rels.map(r=>r.patient);
}
export async function canAccessPatient(user,patientId){
 if(user.role==='patient')return String(user._id)===String(patientId);
 if(user.role==='hospitalAdmin'){
  const rel=await Relationship.findOne({user:user._id,patient:patientId,role:'hospitalAdmin',status:'approved'});return !!rel;
 }
 return !!(await Relationship.exists({user:user._id,patient:patientId,status:'approved'}));
}
export async function authorizedUserIds(patientId){
 const rels=await Relationship.find({patient:patientId,status:'approved'}).select('user');
 return [String(patientId),...rels.map(r=>String(r.user))];
}
export async function resolvePatientCode(code,name){
 const p=await PatientProfile.findOne({patientCode:code}).populate('user','name role status');
 if(!p||p.user?.role!=='patient'||p.user.status!=='active')return null;
 if(name&&normalize(p.user.name)!==normalize(name))return null;
 return p.user;
}
export const normalize=s=>String(s||'').trim().replace(/\s+/g,' ').toLocaleLowerCase();
