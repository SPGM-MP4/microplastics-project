import React from "react";

export default function MeuProjeto() {
  const [openPoster, setOpenPoster] = React.useState(false);

  const videoSrc = "Video.mp4";
  const posterSrc = "Cartaz.png";

  const pageHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Meu Projeto - Microplásticos</title>
  </head>
  <body>
    <main class="container">
      <header>
        <h1>My Project — Microplastics</h1>
      </header>
      <section>
        <h2>Project Concept</h2>
        <p>The concept I chose for my artefact is environmental awareness, specifically focusing on microplastics and their impact on ecosystems and human health. Microplastics are extremely small plastic particles that are often invisible to the naked eye, but they are present in oceans, soil, food, and even drinking water.</p>
      </section>
    </main>
  </body>
</html>`;

  const styles = `:root{--bg:#05070d;--panel:#0f1724;--muted:#94a3b8;--accent:#3b82f6}
  body{margin:0;font-family:Inter,system-ui,Segoe UI,Roboto,Arial;background:linear-gradient(180deg,var(--bg),#0b1220);color:#e6eef8}
  .container{max-width:900px;margin:48px auto;padding:24px}
  .card{background:rgba(15,23,36,.75);border-radius:10px;padding:18px;margin-bottom:24px}
  h1{margin:0 0 6px;font-size:28px}
  h2{margin:0 0 8px;font-size:18px}
  p{color:var(--muted);margin:0 0 12px}
  .video, .poster{width:100%;background:#000;border-radius:8px}
  .poster img{width:100%;height:auto;display:block;cursor:pointer;border-radius:8px}
  .controls{display:flex;gap:8px;justify-content:flex-end;margin-top:8px}
  .btn{background:transparent;border:1px solid rgba(255,255,255,.08);color:var(--muted);padding:8px 10px;border-radius:6px;text-decoration:none}
  .modal{position:fixed;inset:0;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center;z-index:999}
  .modal img{max-width:95%;max-height:95%}
  .close{position:absolute;right:18px;top:18px;color:#fff;border:none;background:transparent;font-size:20px;cursor:pointer}`;

  return (
    <div style={{minHeight:'100vh',background:'linear-gradient(180deg,#05070d,#0b1220)',color:'#e6eef8',padding:'48px 24px',boxSizing:'border-box'}}>
      <style>{styles}</style>
      <main className="container" style={{maxWidth:900,margin:'0 auto'}}>
        <header style={{textAlign:'center',marginBottom:18}}>
          <div style={{display:'inline-block',background:'rgba(59,130,246,.12)',color:'var(--accent)',padding:'6px 10px',borderRadius:999,fontSize:13,marginBottom:8}}>School Project</div>
          <h1>My Project — Microplastics</h1>
          <p style={{color:'#94a3b8',maxWidth:700,margin:'8px auto 0'}}>Presentation with video and poster explaining microplastics and their impact on ecosystems and health.</p>
        </header>

        <section className="card" style={{marginBottom:24}}>
          <h2>Project Concept</h2>
          <p>
            The concept I chose for my artefact is environmental awareness, specifically focusing on microplastics and their impact on ecosystems and human health. Microplastics are extremely small plastic particles that are often invisible to the naked eye, but they are present in oceans, soil, food, and even drinking water.
          </p>

          <p>
            This concept is present in my artefact through both the video and the poster, which work together to inform and alert the audience. The video shows where microplastics come from, such as plastic waste, synthetic clothing, and everyday products, and explains how they spread through nature. The poster reinforces this message visually by using strong images and short, direct text to make the problem easy to understand at a glance. Together, they aim to raise awareness and encourage people to reflect on their daily habits and the long-term consequences of plastic consumption.
          </p>

          <p>
            Through this project, I learned how powerful visual communication can be when addressing environmental issues. Researching microplastics helped me understand how widespread and harmful they are, especially because they are often ignored due to their size. I also learned how to transform complex information into clear and accessible content for a general audience.
          </p>

          <p>
            One of the main choices I made was to combine a video with a poster. I agreed to this approach because the video allows for explanation and storytelling, while the poster delivers an immediate visual impact. We chose simple language and strong imagery so the message could be understood quickly, even by people with no prior knowledge of the topic.
          </p>

          <p>
            What worked well was the clarity of the message and the consistency between the video and the poster. Both artefacts supported each other and stayed focused on raising awareness rather than overwhelming the audience with too much data.
          </p>

          <p>
            One of the main difficulties was deciding how much information to include. Microplastics are a complex topic, and simplifying it without losing accuracy was challenging. Time management and aligning creative ideas were also demanding.
          </p>

          <p>
            If I were to improve this project in the future, I would include more interactive elements, such as real-life examples or solutions people can easily apply, to make the message even more engaging and impactful.
          </p>
        </section>

        <section className="card" style={{marginBottom:24}}>
          <h2>Vídeo</h2>
          <p style={{color:'#94a3b8'}}>Watch the project video</p>
          <div className="video" style={{borderRadius:8,overflow:'hidden'}}>
            <video src={videoSrc} controls style={{display:'block',width:'100%'}} />
          </div>
        </section>

        <section className="card" style={{marginBottom:24}}>
          <h2>Poster</h2>
          <p style={{color:'#94a3b8'}}>View and download the project poster</p>
          <div className="poster" style={{marginBottom:8}}>
            <img src={posterSrc} alt="Poster do projeto" onClick={() => setOpenPoster(true)} style={{width:'100%',height:'auto',borderRadius:8,cursor:'pointer'}} />
          </div>
          <div className="controls" style={{display:'flex',justifyContent:'flex-end'}}>
            <a className="btn" href={posterSrc} download style={{border:'1px solid rgba(255,255,255,.08)',padding:'8px 10px',borderRadius:6,color:'#94a3b8',textDecoration:'none'}}>Download Poster</a>
          </div>
        </section>

        <section className="card">
          <h2>Website Code</h2>
          <p style={{color:'#94a3b8'}}>Full source code of the website (HTML)</p>
          <pre style={{whiteSpace:'pre-wrap',overflow:'auto',padding:12,background:'rgba(0,0,0,0.35)',borderRadius:8,color:'#dbeafe'}}>{pageHtml}</pre>
        </section>

        {openPoster && (
          <div className="modal" style={{position:'fixed',inset:0,background:'rgba(0,0,0,.9)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:999}} onClick={(e)=>{ if(e.target === e.currentTarget) setOpenPoster(false)}}>
            <button onClick={() => setOpenPoster(false)} style={{position:'absolute',right:18,top:18,color:'#fff',background:'transparent',border:'none',fontSize:20,cursor:'pointer'}}>✕</button>
            <img src={posterSrc} alt="Poster fullscreen" style={{maxWidth:'95%',maxHeight:'95%'}} />
          </div>
        )}

      </main>
    </div>
  );
}
