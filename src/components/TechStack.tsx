import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';

const techStack = [
  // Frontend
  { name: 'React', level: 90, category: 'frontend' },
  { name: 'Angular', level: 85, category: 'frontend' },
  { name: 'Next.js', level: 80, category: 'frontend' },
  { name: 'TypeScript', level: 88, category: 'frontend' },
  { name: 'JavaScript', level: 90, category: 'frontend' },
  { name: 'Tailwind', level: 85, category: 'frontend' },
  
  // Backend
  { name: 'Spring Boot', level: 85, category: 'backend' },
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'Python', level: 80, category: 'backend' },
  
  // ML / AI (New)
  { name: 'PyTorch', level: 85, category: 'ai' },
  { name: 'TensorFlow', level: 80, category: 'ai' },
  { name: 'Scikit-learn', level: 85, category: 'ai' },
  { name: 'OpenCV', level: 75, category: 'ai' },
  { name: 'LangChain', level: 80, category: 'ai' },
  { name: 'Hugging Face', level: 85, category: 'ai' },
  { name: 'Generative AI', level: 82, category: 'ai' },
  
  // Cloud / Ops
  { name: 'GCP', level: 75, category: 'cloud' },
  { name: 'Docker', level: 80, category: 'cloud' },
  { name: 'Kubernetes', level: 70, category: 'cloud' },
  { name: 'Firebase', level: 85, category: 'cloud' },
];

const TechStack = () => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);

  useEffect(() => {
    if (!sceneRef.current) return;

    // Module aliases
    const Engine = Matter.Engine,
      Render = Matter.Render,
      Runner = Matter.Runner,
      Bodies = Matter.Bodies,
      Composite = Matter.Composite,
      Mouse = Matter.Mouse,
      MouseConstraint = Matter.MouseConstraint,
      Events = Matter.Events;

    // Create engine
    const engine = Engine.create();
    engineRef.current = engine;
    const world = engine.world;

    // Create renderer
    const width = sceneRef.current.clientWidth;
    const height = 600; // Fixed height for the container

    const render = Render.create({
      element: sceneRef.current,
      engine: engine,
      options: {
        width,
        height,
        background: 'transparent',
        wireframes: false,
        pixelRatio: window.devicePixelRatio,
      },
    });

    // Boundaries
    const wallOptions = { 
        isStatic: true, 
        render: { visible: false },
        restitution: 0.8,
    };
    
    // Floor, Walls (No ceiling so balls can fall in)
    const ground = Bodies.rectangle(width / 2, height + 50, width, 100, wallOptions);
    const leftWall = Bodies.rectangle(-50, height / 2, 100, height * 4, wallOptions); // Taller walls
    const rightWall = Bodies.rectangle(width + 50, height / 2, 100, height * 4, wallOptions);

    Composite.add(world, [ground, leftWall, rightWall]);

    // Tech "Balls"
    const bodies = techStack.map((tech) => {
      // Color mapping based on category
      let color = '#ffffff';
      if (tech.category === 'frontend') color = '#3b82f6'; // Blue
      if (tech.category === 'backend') color = '#10b981'; // Emerald
      if (tech.category === 'ai') color = '#a855f7'; // Purple
      if (tech.category === 'cloud') color = '#f97316'; // Orange

      // Random position spread - start well above
      const x = Math.random() * (width - 100) + 50;
      const y = Math.random() * -500 - 100; // Start from -100 to -600

      const radius = 35 + (tech.level / 100) * 15; // Size based on level

      const body = Bodies.circle(x, y, radius, {
        restitution: 0.9,
        friction: 0.005,
        density: 0.04,
        frictionAir: 0.005, // Lower air friction to fall faster
        render: {
          fillStyle: color,
          strokeStyle: '#ffffff',
          lineWidth: 2,
        },
        label: tech.name, // Store name in label
      });
      
      return body;
    });

    Composite.add(world, bodies);

    // Mouse control
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: {
          visible: false,
        },
      },
    });

    Composite.add(world, mouseConstraint);
    render.mouse = mouse; // Keep the mouse in sync with rendering

    // Custom rendering for text
    Events.on(render, 'afterRender', () => {
      const context = render.context;
      context.font = 'bold 14px "Inter", sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = '#ffffff';

      bodies.forEach((body) => {
        const { x, y } = body.position;
        // Draw Shadow/Glow (optional)
        // context.shadowColor = body.render.fillStyle as string;
        // context.shadowBlur = 15;
        
        // Draw Text
        context.fillText(body.label, x, y);
      });
    });

    // Run the engine
    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    // Resize handler
    const handleResize = () => {
        if(!sceneRef.current) return;
        const newWidth = sceneRef.current.clientWidth;
        render.canvas.width = newWidth;
        render.options.width = newWidth;
        
        // Reposition walls
        Matter.Body.setPosition(ground, { x: newWidth / 2, y: height + 50 });
        Matter.Body.setPosition(rightWall, { x: newWidth + 50, y: height / 2 });
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      Render.stop(render);
      Runner.stop(runner);
      if (render.canvas) render.canvas.remove();
      Composite.clear(world, false);
      Engine.clear(engine);
    };
  }, []);

  return (
    <section id="tech-stack" className="py-24 relative overflow-hidden bg-black/40">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Tech Universe</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Drag, throw, and explore the technologies I work with. 
            <span className="block mt-2 text-sm text-neon-purple/80">
              (Gravity Enabled)
            </span>
          </p>
        </div>

        <div className="relative w-full h-[600px] border border-white/10 rounded-3xl overflow-hidden glass-card shadow-2xl shadow-neon-purple/10">
            {/* Legend */}
            <div className="absolute top-4 left-4 z-10 flex gap-3 flex-wrap pointer-events-none select-none p-4 rounded-xl bg-black/50 backdrop-blur-md">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div><span className="text-xs text-white/80">Frontend</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div><span className="text-xs text-white/80">Backend</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500"></div><span className="text-xs text-white/80">AI / ML</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500"></div><span className="text-xs text-white/80">Cloud</span></div>
            </div>
            
            <div ref={sceneRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        </div>
      </div>
    </section>
  );
};

export default TechStack; 