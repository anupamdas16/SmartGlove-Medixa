import jwt from 'jsonwebtoken';
import {User} from '../models/index.js';
export async function auth(req,res,next){try{const token=req.cookies?.medixa_session||String(req.headers.authorization||'').replace(/^Bearer\s+/i,'');if(!token) return res.status(401).json({message:'Please sign in.'});const payload=jwt.verify(token,process.env.JWT_SECRET);const user=await User.findById(payload.id).select('-passwordHash');if(!user||user.status!=='active')return res.status(403).json({message:'Account is not active.'});req.user=user;next()}catch{return res.status(401).json({message:'Your session has expired. Please sign in again.'})}}
export const allow=(...roles)=>(req,res,next)=>roles.includes(req.user?.role)?next():res.status(403).json({message:'You do not have permission to perform this action.'});
export function deviceAuth(req,res,next){if(!process.env.DEVICE_TOKEN||req.get('x-device-token')!==process.env.DEVICE_TOKEN)return res.status(401).json({message:'Invalid device credentials.'});next()}
