// Column-major 4x4 matrices, suitable for WebGL and other 3D graphics.
export default class M4 {
	static identity() { return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]); }
	static setIdentity(out) { out[0]=1; out[1]=0; out[2]=0; out[3]=0; out[4]=0; out[5]=1; out[6]=0; out[7]=0; out[8]=0; out[9]=0; out[10]=1; out[11]=0; out[12]=0; out[13]=0; out[14]=0; out[15]=1; return out; }
	static translation(x,y,z) { return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]); }
	static setTranslation(out,x,y,z) { M4.setIdentity(out); out[12]=x; out[13]=y; out[14]=z; return out; }
	static scaling(x,y,z) { return new Float32Array([x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1]); }
	static setScaling(out,x,y,z) { M4.setIdentity(out); out[0]=x; out[5]=y; out[10]=z; return out; }
	static rotationX(degrees) { const r=degrees*Math.PI/180,c=Math.cos(r),s=Math.sin(r); return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]); }
	static setRotationX(out,degrees) { const r=degrees*Math.PI/180,c=Math.cos(r),s=Math.sin(r); M4.setIdentity(out); out[5]=c; out[6]=s; out[9]=-s; out[10]=c; return out; }
	static rotationY(degrees) { const r=degrees*Math.PI/180,c=Math.cos(r),s=Math.sin(r); return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]); }
	static setRotationY(out,degrees) { const r=degrees*Math.PI/180,c=Math.cos(r),s=Math.sin(r); M4.setIdentity(out); out[0]=c; out[2]=-s; out[8]=s; out[10]=c; return out; }
	static rotationZ(degrees) { const r=degrees*Math.PI/180,c=Math.cos(r),s=Math.sin(r); return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]); }
	static setRotationZ(out,degrees) { const r=degrees*Math.PI/180,c=Math.cos(r),s=Math.sin(r); M4.setIdentity(out); out[0]=c; out[1]=s; out[4]=-s; out[5]=c; return out; }
	static perspective(fov,aspect,near,far) { const f=1/Math.tan(fov/2),q=1/(near-far); return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)*q,-1,0,0,2*far*near*q,0]); }
	static setPerspective(out,fov,aspect,near,far) { const f=1/Math.tan(fov/2),q=1/(near-far); out[0]=f/aspect; out[1]=0; out[2]=0; out[3]=0; out[4]=0; out[5]=f; out[6]=0; out[7]=0; out[8]=0; out[9]=0; out[10]=(far+near)*q; out[11]=-1; out[12]=0; out[13]=0; out[14]=2*far*near*q; out[15]=0; return out; }
	static orthographic(l,r,b,t,n,f) { return new Float32Array([2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]); }
	static setOrthographic(out,l,r,b,t,n,f) { out[0]=2/(r-l); out[1]=0; out[2]=0; out[3]=0; out[4]=0; out[5]=2/(t-b); out[6]=0; out[7]=0; out[8]=0; out[9]=0; out[10]=-2/(f-n); out[11]=0; out[12]=-(r+l)/(r-l); out[13]=-(t+b)/(t-b); out[14]=-(f+n)/(f-n); out[15]=1; return out; }
	static multiply(a,b) { const out=new Float32Array(16); for(let c=0;c<4;c++)for(let r=0;r<4;r++)out[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3]; return out; }
	static setMultiply(out,a,b) { const result=M4.multiply(a,b); for(let i=0;i<16;i++) out[i]=result[i]; return out; }
	static transpose(a) { const out=new Float32Array(16); for(let r=0;r<4;r++)for(let c=0;c<4;c++)out[c*4+r]=a[r*4+c]; return out; }
	static setTranspose(out,a) { const result=M4.transpose(a); for(let i=0;i<16;i++) out[i]=result[i]; return out; }
	static transformPoint(a,x,y,z,w=1) { if(Array.isArray(x)||x instanceof Float32Array)[x,y,z,w]=[x[0],x[1],x[2],x[3]??1]; const q=[a[0]*x+a[4]*y+a[8]*z+a[12]*w,a[1]*x+a[5]*y+a[9]*z+a[13]*w,a[2]*x+a[6]*y+a[10]*z+a[14]*w,a[3]*x+a[7]*y+a[11]*z+a[15]*w]; return q[3]&&q[3]!==1?q.slice(0,3).map(v=>v/q[3]):q.slice(0,3); }
	static degToRad(degrees) { return degrees * Math.PI / 180; }
	
}
