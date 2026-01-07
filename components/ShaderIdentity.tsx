"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

// RETROFIT INSTRUCTION: Add 'profileImage' prop to accept a URL
export function ShaderIdentity({ profileImage }: { profileImage?: string }) {
    const containerRef = useRef<HTMLDivElement>(null)
    const sceneRef = useRef<{
        camera: THREE.Camera
        scene: THREE.Scene
        renderer: THREE.WebGLRenderer
        uniforms: any
        animationId: number
    } | null>(null)

    useEffect(() => {
        if (!containerRef.current) return

        const container = containerRef.current

        // Vertex shader
        const vertexShader = `
      void main() {
        gl_Position = vec4( position, 1.0 );
      }
    `

        // Fragment shader
        const fragmentShader = `
      #define TWO_PI 6.2831853072
      #define PI 3.14159265359

      precision highp float;
      uniform vec2 resolution;
      uniform float time;

      void main(void) {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        float t = time*0.05;
        float lineWidth = 0.002;

        vec3 color = vec3(0.0);
        for(int j = 0; j < 3; j++){
          for(int i=0; i < 5; i++){
            color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*5.0 - length(uv) + mod(uv.x+uv.y, 0.2));
          }
        }
        
        gl_FragColor = vec4(color[0],color[1],color[2],1.0);
      }
    `

        // Initialize Three.js scene
        const camera = new THREE.Camera()
        camera.position.z = 1

        const scene = new THREE.Scene()
        const geometry = new THREE.PlaneGeometry(2, 2)

        const uniforms = {
            time: { type: "f", value: 1.0 },
            resolution: { type: "v2", value: new THREE.Vector2() },
        }

        const material = new THREE.ShaderMaterial({
            uniforms: uniforms,
            vertexShader: vertexShader,
            fragmentShader: fragmentShader,
        })

        const mesh = new THREE.Mesh(geometry, material)
        scene.add(mesh)

        // FIX: Set alpha to true for transparency support
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setPixelRatio(window.devicePixelRatio)

        // FIX: Ensure canvas is block to prevent inline spacing issues
        renderer.domElement.style.display = "block"

        container.appendChild(renderer.domElement)

        // Handle window resize
        const onWindowResize = () => {
            const width = container.clientWidth
            const height = container.clientHeight
            renderer.setSize(width, height)
            uniforms.resolution.value.x = renderer.domElement.width
            uniforms.resolution.value.y = renderer.domElement.height
        }

        // Initial resize
        onWindowResize()
        window.addEventListener("resize", onWindowResize, false)

        // Animation loop
        const animate = () => {
            const animationId = requestAnimationFrame(animate)
            uniforms.time.value += 0.05
            renderer.render(scene, camera)

            if (sceneRef.current) {
                sceneRef.current.animationId = animationId
            }
        }

        // Store scene references for cleanup
        sceneRef.current = {
            camera,
            scene,
            renderer,
            uniforms,
            animationId: 0,
        }

        // Start animation
        animate()

        // Cleanup function
        return () => {
            window.removeEventListener("resize", onWindowResize)

            if (sceneRef.current) {
                cancelAnimationFrame(sceneRef.current.animationId)

                if (container && sceneRef.current.renderer.domElement) {
                    container.removeChild(sceneRef.current.renderer.domElement)
                }

                sceneRef.current.renderer.dispose()
                geometry.dispose()
                material.dispose()
            }
        }
    }, [])

    return (
        // FIX: Use h-screen to ensure full viewport height, kept relative and overflow-hidden
        <div className="relative h-screen w-full bg-black overflow-hidden">
            {/* The Shader Background */}
            <div
                ref={containerRef}
                className="absolute inset-0 z-0 bg-transparent"
            />

            {/* Content Wrapper */}
            {/* FIX: added bg-transparent, flex-col, items-center, justify-center, full dimensions */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full w-full bg-transparent text-center space-y-8 pointer-events-none">

                {/* Profile Picture overlay */}
                <div className="p-1 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-pulse pointer-events-auto">
                    <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-black bg-black">
                        {profileImage && (
                            <img
                                src={profileImage}
                                alt="Creator Profile"
                                className="w-full h-full object-cover"
                            />
                        )}
                    </div>
                </div>

                {/* Text Content */}
                {/* FIX: Removed mix-blend-difference to avoid black box issues */}
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white leading-none">
                        DESIGNING<br />THE UNSEEN
                    </h1>
                    <div className="space-y-2">
                        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-widest">
                            ZURI ABARA
                        </h2>
                        <p className="text-blue-200 uppercase tracking-[0.5em] text-xs md:text-sm">
                            Digital Alchemist
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
