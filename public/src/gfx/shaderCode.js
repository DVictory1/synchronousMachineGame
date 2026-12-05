
export const rect_vertex_shader_instanced =
`#version 300 es

layout(location = 0) in vec4 a_position;
layout(location = 1) in vec2 a_texCoord;
layout(location = 2) in vec4 a_offset;
layout(location = 3) in vec2 a_scale;
layout(location = 4) in vec2 a_texIndex;
layout(location = 5) in vec4 a_whiteSwap;
layout(location = 6) in vec4 a_blackSwap;
layout(location = 7) in float a_rotation;

out vec2 v_texCoord;
out vec2 v_texIndex;
out vec4 v_whiteSwap;
out vec4 v_blackSwap;


uniform mat4 view;
uniform mat4 camera;

void main() {

	vec4 position = a_position;

	position.xy *= a_scale.xy;

	float angle = radians(a_rotation);
	float s = sin(angle);
	float c = cos(angle);
	position.xy = mat2(c, s, -s, c) * position.xy;
	
	position.xyz += a_offset.xyz;

    gl_Position = camera*view*position;
	v_texCoord = a_texCoord;
	v_texIndex = a_texIndex;
	v_whiteSwap = a_whiteSwap;
	v_blackSwap = a_blackSwap;
}`

export const rect_fragment_shader_instanced =
`#version 300 es
  
precision highp float;

in vec2 v_texCoord;
in vec2 v_texIndex;
in vec4 v_whiteSwap;
in vec4 v_blackSwap;

uniform vec2 u_atlasScale;
uniform sampler2D u_texture;
     
out vec4 outColor;
     
void main() {


	vec2 finalTexCoord = (v_texCoord+v_texIndex)*u_atlasScale;
	vec4 fragColour = texture(u_texture,finalTexCoord);
	if(fragColour.w == 0.0){
		discard;
	}else if(fragColour.xyz == vec3(0.0,0.0,0.0)){
		fragColour = v_blackSwap;
	}else if(fragColour.xyz == vec3(1.0,1.0,1.0)){
		fragColour = v_whiteSwap;
	} 
	outColor = fragColour; 
}`




