import React from 'react'
import Navbar from '../Components/Navbar';

const About = () => {
  return (
    <>
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-2 items-start
                      text-white
                      bg-gradient-to-br from-blue-950 via-cyan-950 to-red-900
                      min-h-screen
                      p-6 md:p-12 mt-10 gap-4">

        {/* LEFT COLUMN */}
        <div className="bg-white/10 backdrop-blur-sm 
                border border-white/20
                rounded-2xl 
                p-6
                max-w-2xl
                transition duration-300 
                hover:bg-white/20 hover:scale-[1.02]">

  <p className="text-sm md:text-base lg:text-lg
                font-light
                leading-relaxed
                text-center md:text-left mb-4">

    I am a First-Class BSc (Hons) Applied Business Computing graduate and award-winning software developer, recognized as Best Student in Applied Business Computing (2022) and recipient of the Angela Matlapeng: Best Woman in Computing (2022) award. My work sits at the intersection of technology, innovation, and business transformation.
  </p>

  <p className="text-sm md:text-base lg:text-lg
                font-light
                leading-relaxed
                text-center md:text-left mb-4">

    From May 2023 to April 2025, I worked at Botswana Telecommunications Corporation (BTC) as an Innovation Developer (Graduate Trainee), where I designed and developed a full-stack MERN Innovation Portal that centralized internal and external idea submissions. The platform reduced idea evaluation time by 80%, improved cross-department collaboration, and enabled new revenue opportunities. I also led process optimization initiatives, integrated internal APIs, enhanced UI/UX using React and MUI, and facilitated the BTC x BOCRA Hackathon, which attracted over 100 submissions with a four-day evaluation turnaround.
  </p>

  <p className="text-sm md:text-base lg:text-lg
                font-light
                leading-relaxed
                text-center md:text-left mb-4">

    Prior to BTC, I worked as a Software Engineer Intern at ICL Botswana, where I improved client satisfaction by 80% through rapid issue resolution, developed a task management system that automated manual processes, conducted system audit testing, and supported executive teams with system adoption and training.
  </p>

  <p className="text-sm md:text-base lg:text-lg
                font-light
                leading-relaxed
                text-center md:text-left">

    I specialize in building scalable backend architectures, clean API layers, data-driven systems, and user-focused front-end interfaces. My work reflects a strong balance of analytical precision, product thinking, and governance awareness with a growing focus on fintech, digital payments, and scalable innovation systems.
  </p>

</div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col items-center md:items-start mt-10 md:mt-0">
          <h3 className="text-lg md:text-xl lg:text-2xl font-light mb-6 text-center md:text-left">
            I have independently built multiple full-stack systems including:
          </h3>

          <ul className="space-y-6 w-full max-w-xl">

<a 
  href="https://innovation.btc.bw" 
  target="_blank" 
  rel="noopener noreferrer"
  className="block"
>
<li className="bg-white/10 backdrop-blur-sm 
                 border border-white/20
                 rounded-2xl 
                 p-5 
                 text-sm md:text-base 
                 font-light 
                 leading-relaxed
                 transition duration-300 
                 hover:bg-white/20 hover:scale-[1.02]">

    <h3 className="font-semibold mb-2">BTC Innovation Portal</h3>
    <p>
      Built with the MERN stack featuring to automate the process of submitting and evaluating investment ideas. (Click to view)
    </p>
  </li>
</a>
  
  <li className="bg-white/10 backdrop-blur-sm 
                 border border-white/20
                 rounded-2xl 
                 p-5 
                 text-sm md:text-base 
                 font-light 
                 leading-relaxed
                 transition duration-300 
                 hover:bg-white/20 hover:scale-[1.02]">

    <h3 className="font-semibold mb-2">Employee Onboarding Application</h3>
    <p>
      Digitized documentation workflows and automated internal onboarding processes. (Click to view)
    </p>
  </li>

  <li className="bg-white/10 backdrop-blur-sm 
                 border border-white/20
                 rounded-2xl 
                 p-5 
                 text-sm md:text-base 
                 font-light 
                 leading-relaxed
                 transition duration-300 
                 hover:bg-white/20 hover:scale-[1.02]">

    <h3 className="font-semibold mb-2">Nail Appointment System</h3>
    <p>
      Automated appointment booking and replaced traditional manual scheduling processes. (Click to view)
    </p>
  </li>

  <li className="bg-white/10 backdrop-blur-sm 
                 border border-white/20
                 rounded-2xl 
                 p-5 
                 text-sm md:text-base 
                 font-light 
                 leading-relaxed
                 transition duration-300 
                 hover:bg-white/20 hover:scale-[1.02]">

    <h3 className="font-semibold mb-2">Prism Finance</h3>
    <p>
      A financial analytics API built with Node.js and PostgreSQL, simulating bank-grade
      transaction ingestion, role-based access control, and behavioral financial insights.
    </p>
  </li>

</ul>
        </div>

      </div>
    </>
  )
}

export default About