const canvas=$('canvas'),gl=canvas.getContext('webgl'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let progress=0
function scrollScene(){
 if(reduce)return
 progress=Math.min(1,Math.max(0,scrollY/Math.max(1,$('.journey').offsetHeight-$('#home').offsetHeight)))
 $('.portal').style.clipPath='circle('+Math.max(0,(progress-.27)*150)+'%)'
 for(const s of ['header','.headline','.bar']){const e=$(s);e.style.opacity=Math.max(0,1-progress*4);e.inert=progress>.25}
 if(!gl)$('#home').style.backgroundPosition='50% '+(50+progress*50)+'%'
}
addEventListener('scroll',scrollScene);scrollScene()
if(gl&&!reduce){
 const program=gl.createProgram()
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s)}
 shader(gl.VERTEX_SHADER,'attribute vec2 a; varying vec2 v; void main(){v=vec2(a.x,-a.y)*.5+.5;gl_Position=vec4(a,0.,1.);}')
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 v; uniform sampler2D tex; uniform float t,p,r;
 void main(){
 vec2 uv=(v-.5)*vec2(min(1.,r/1.5),min(1.,1.5/r))*(1.-.48*p)+vec2(.5-.065*(1.-smoothstep(.5,1.45,r)),.5+.19*p);
 float d=length((v-.5)*vec2(r,1.));
 float wave=sin(uv.y*205.+t*1.9+sin(uv.x*39.+t))+.5*sin(uv.y*490.-t*2.+uv.x*65.);
 uv.y+=.0005*wave*smoothstep(.575,.75,uv.y);
 uv+=.012*sin(d*100.-p*36.)*smoothstep(.12,.4,p)*(v-.5);
 vec3 c=texture2D(tex,uv).rgb;
 c*=1.+.07*sin(t*3.+uv.x*93.)*smoothstep(.75,1.,c.r);
 gl_FragColor=vec4(c,1.);}`)
 gl.linkProgram(program);gl.useProgram(program)
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 const [t,p,r]=['t','p','r'].map(k=>gl.getUniformLocation(program,k))
 const img=new Image()
 img.onload=()=>{
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
 function resize(){canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight;gl.viewport(0,0,canvas.width,canvas.height);gl.uniform1f(r,canvas.width/canvas.height)}
 resize();addEventListener('resize',resize)
 function draw(ms){if(progress<1 && !modal.open){gl.uniform1f(t,ms/1000);gl.uniform1f(p,progress);gl.drawArrays(gl.TRIANGLES,0,3)}requestAnimationFrame(draw)}draw(0)
 };img.src='9.jpg'
}
