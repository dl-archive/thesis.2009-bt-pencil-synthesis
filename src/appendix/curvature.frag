// author: Daniel Müller - dm@g4t3.de

#version 120
#extension GL_EXT_gpu_shader4 : enable

// geometry, normals and mask are supposed to be equely sized
uniform sampler2D geometry;
uniform sampler2D normals;

//speeds up the calculation by discarding on black pixel
uniform sampler2D mask; 

uniform vec2 offset1 = vec2(1f, 0f);
uniform vec2 offset2 = vec2(0f, 1f);

varying out vec4 dst;

struct ray
{
	vec3 dir;
	vec3 pos;
};

ray fetchRay(in vec2 src_size, in vec2 offset = vec2(0f, 0f))
{
	ray r;
	r.dir = normalize(
		texture2D(normals, (gl_FragCoord.xy + offset) * src_size).rgb);
	r.pos = texture2D(geometry, (gl_FragCoord.xy + offset) * src_size).rgb;
	return r;
}

void main (void) 
{
	vec2 src_size = 1f / vec2(textureSize2D(geometry, 0));

	if(texture2D(mask, gl_FragCoord.xy * src_size).r == 0f)
		vec4(0f);

	ray r0 = fetchRay(src_size);
	ray r1 = fetchRay(src_size, offset1);
	ray r2 = fetchRay(src_size, offset2);

	// transformation to origin and rotation around y-axis onto x = 0 plane
	vec2 r0_xz = r0.dir.xz / length(r0.dir.xz);

	if(length(r0.dir.xz) == 0) // not needed in eyespace
		r0_xz = vec2(0f);

	mat4 t = mat4(1f, 0f, 0f, 0f, 0f, 1f, 0f, 0f, 0f, 0f, 1f, 0f, 
		-r0.pos.x, -r0.pos.y, -r0.pos.z, 1f);

	mat4 ry = mat4(
		+r0_xz[1], 0f, r0_xz[0], 0f,
		  	  0f, 1f, 	 	 0f, 0f,
		-r0_xz[0], 0f, r0_xz[1], 0f,
			  0f, 0f, 	 0f, 1f) * t;

	// rotation around x-axis onto y = 0 plane
	vec4 r0_yz = ry * vec4(r0.pos + r0.dir, 1f); // / length(r0.dir);

	mat4 m = mat4(
		 1f, 	 0f,        0, 0f,
 		 0f, r0_yz[2], r0_yz[1], 0f,
		 0f,-r0_yz[1], r0_yz[2], 0f,
		 0f, 	 0f,       0f, 1f) * ry;

	ray r00, r01, r02;

	// parameterization of the two adjacent rays
	r01.dir = (m * vec4(r1.pos + r1.dir, 1f)).xyz;
	r01.pos = (m * vec4(r1.pos, 1f)).xyz;
	r02.dir = (m * vec4(r2.pos + r2.dir, 1f)).xyz;
	r02.pos = (m * vec4(r2.pos, 1f)).xyz;

	// plane p0(uv) in z = 0 is dot((0,0,1),x) = 0
	// plane p1(st) in z = 1 is dot((0,0,1),x) - 1 = 0

	// intersect r1 and r2 with p0 and p1 to obtain s,t and u, v values

	// parameterizaion is [s - u, t - v, u, v]
	// parameterized ray0 is [0,0,0,0] in its local frame

	vec4 _r1;	// parameterized ray1
	_r1.zw = ((-r01.pos.z) / r01.dir.z * r01.dir + r01.pos).xy;
	_r1.xy = ((-r01.pos.z + 1) / r01.dir.z * r01.dir + r01.pos).xy - _r1.zw;
	vec4 _r2;	// parameterized ray2
	_r2.zw = ((r02.pos.z) / r02.dir.z * r02.dir + r02.pos).xy;
	_r2.xy = ((r02.pos.z + 1) / r02.dir.z * r02.dir + r02.pos).xy - _r2.zw;

	// assume that the area formed by three intersection points, 
	// in the z = lambda plane, becomes zero, the corresponding 
	// rays will focus at a slit
	float A = _r1.x * _r2.y - _r2.x * _r1.y; 
	float B = _r1.x * _r2.w - _r2.x * _r1.w - _r1.y * _r2.z + _r2.y * _r1.z; 
	float C = _r1.z * _r2.w - _r2.z * _r1.w; 

	float lambda = sqrt(abs(B * B - 4 * A * C));

	// TODO: can still become undefined - e.g. on planar surfaces
	float lambda0 = -2 * C / (B - lambda);
	float lambda1 = -2 * C / (B + lambda);

	// TODO: approximate curvature for planar surfaces

	vec2 pd0 = vec2(_r1.z * lambda0 + _r1.x , _r1.w * lambda0 + _r1.y);
	// that is an assumption of mine, because 
	// the supposed equ. in Kim08 seemed wrong
	vec2 pd1 = vec2(_r2.z * -lambda1 + _r2.x , _r2.w * -lambda1 + _r2.y);

	dst = vec4(pd0, pd1);
}