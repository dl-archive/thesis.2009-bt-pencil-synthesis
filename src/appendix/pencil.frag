// author: Daniel Müller - dm@g4t3.de

#version 120
#extension GL_EXT_gpu_shader4 : enable


uniform sampler2D src; // src should contain Normals in rgb and Depth in a
uniform sampler2D perlin; // should contain cloud noise like texture

varying out vec4 dst;

uniform sampler2D rand;
int rand_offset = 0;

uniform vec2 amplitudes = vec2( 2f, 16f);
uniform ivec2 coverings = ivec2( 4, 3);

uniform vec4 wavelengths = vec4( 8f, 64f, 4f, 8f);

uniform float sketchIntensity = .6f;


const float f = 1f;

const vec2 uv_a = vec2(-f, -f);
const vec2 uv_b = vec2( 0, -f);
const vec2 uv_c = vec2(+f, -f);
const vec2 uv_d = vec2(-f,  0);
const vec2 uv_e = vec2(+f,  0);
const vec2 uv_f = vec2(-f, +f);
const vec2 uv_g = vec2( 0, +f);
const vec2 uv_h = vec2(+f, +f);

const float PI2 = 6.28f;

#define FETCH(__offset) \
texture2D(src, (uv + __offset) * src_size)

#define RAND(__min, __max) \
	(texture2D(rand, vec2(++rand_offset * rand_size, .5f))[rand_offset % 4] \
	* (__max - __min) + __min)

#define PERLIN \
	(1f - (texture2D(perlin, uv * perlin_size).r \
	* sketchIntensity + (1f - sketchIntensity)))


float edge_i(in vec2 uv, in vec2 src_size)
{
	vec4 a = FETCH(uv_a);
	vec4 b = FETCH(uv_b);
	vec4 c = FETCH(uv_c);
	vec4 d = FETCH(uv_d);
	vec4 x = FETCH(vec2(0));	
	vec4 e = FETCH(uv_e);
	vec4 f = FETCH(uv_f);	
	vec4 g = FETCH(uv_g);
	vec4 h = FETCH(uv_h);

	//float Iz1	= (pow(1f - .5f * abs(a.a - h.a), 8f)) 
	//			* (pow(1f - .5f * abs(c.a - f.a), 8f));

	float Iz2 =  1f - 
	           (.5f * (abs(a.a - x.a) + abs(c.a - x.a) 
	                +  abs(f.a - x.a) + abs(h.a - x.a)) 
	          +  1f * (abs(b.a - x.a) + abs(d.a - x.a) 
	                +  abs(e.a - x.a) + abs(g.a - x.a)));
	
	// normalize should be used to retrieve 
	// valid normals from background colors
	float In = .5f * (dot(normalize(a.rgb), normalize(h.rgb)) 
	                + dot(normalize(c.rgb), normalize(f.rgb)));

	return In * Iz2;
}


void main (void) 
{
	vec2 src_size = 1f / vec2(textureSize2D(src, 0));
	float rand_size = 1f / textureSize2D(rand, 0).x;
	vec2 perlin_size = 1f / vec2(textureSize2D(perlin, 0));

	vec2 uv = vec2(gl_FragCoord.xy);
	vec2 uv_s = uv * src_size;

	vec2 intensity = vec2(0f);
	vec2 uv_modified;

	// lighter sketchy lines
	for(int i = 0; i < coverings[1]; ++i)
	{
		uv_modified = uv;
		uv_modified.x += amplitudes[1]
			* sin(RAND(wavelengths[2], wavelengths[3]) 
			* uv_s.y + RAND(0f, PI2)) - RAND(-1f,+1f);
		uv_modified.y += amplitudes[1]
			* cos(RAND(wavelengths[2], wavelengths[3])
			* uv_s.x + RAND(0f, PI2)) - RAND(-1f,+1f);
		intensity[1] += edge_i(uv_modified, src_size);
	}

	// darker final lines
	for(int i = 0; i < coverings[0]; ++i)
	{
		uv_modified = uv;
		uv_modified.x += amplitudes[0] 
			* sin(RAND(wavelengths[0], wavelengths[1]) 
			* uv_s.y + RAND(0f, PI2)) - RAND(-1f,+1f);
		uv_modified.y += amplitudes[0] 
			* cos(RAND(wavelengths[0], wavelengths[1])
			* uv_s.x + RAND(0f, PI2)) - RAND(-1f,+1f);
		intensity[0] += edge_i(uv_modified, src_size);
	}

	float final_i = min(

		1f - (1f - intensity[1] / coverings[1]) * PERLIN, 
		intensity[0] / coverings[0]);

	dst = vec4(vec3(final_i), 0f);
}