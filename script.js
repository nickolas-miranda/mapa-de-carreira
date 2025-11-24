const observer = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); } });
    }, { threshold: 0 });
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

    const addTilt = (el)=>{
      let rqf = null;
      const onMove = (e)=>{
        if(rqf) return;
        rqf = requestAnimationFrame(()=>{
          const r = el.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          const rx = ((y / r.height) - 0.5) * 12;
          const ry = ((x / r.width) - 0.5) * -12;
          el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
          rqf = null;
        });
      };
      const onLeave = ()=>{ el.style.transform = ''; };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
    };
    const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if(canTilt){ document.querySelectorAll('.tilt').forEach(addTilt); }