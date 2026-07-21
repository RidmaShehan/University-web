import Link from "next/link";
import Image from "next/image";
import { BookOpen, Globe2, Lightbulb } from "lucide-react";
import { FadeIn } from "@/components/motion";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden h-[600px] flex items-center justify-center text-center">
      <Image 
        src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        alt="University Campus Hero"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 max-w-4xl px-4 sm:px-6 lg:px-8 mt-16">
        <FadeIn>
          <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] leading-tight font-bold text-white drop-shadow-md">
            Empowering global citizens through transformative education.
          </h1>
          <p className="mt-6 text-lg text-white/90 font-medium drop-shadow-sm max-w-2xl mx-auto">
            Join a diverse community of innovators and leaders dedicated to excellence in research and education at TSHE Campus.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/programs" className="bg-[var(--brand-red)] text-white px-8 py-3 rounded-sm font-bold hover:bg-red-700 transition-colors shadow-lg">
              Explore Programs
            </Link>
            <Link href="/about" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-sm font-bold hover:bg-white/10 transition-colors shadow-lg">
              Learn More
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export function GlobalRecognition() {
  const logos = [
    "AACSB Accredited",
    "EQUIS Accredited",
    "AMBA Accredited",
    "QS 5 Stars",
    "Times Higher Education"
  ];
  
  return (
    <section className="bg-white py-12 border-b border-[var(--line)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-sm font-bold text-[var(--muted)] uppercase tracking-widest mb-8">Global Recognition</h3>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
          {logos.map((logo, i) => (
             <div key={i} className="text-lg font-bold text-[var(--ink)]">
               {logo}
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ManagingDirector() {
  return (
    <section className="bg-[var(--soft)] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] mb-8">Message from the Managing Director</h2>
            <blockquote className="text-xl italic text-[var(--muted)] leading-relaxed border-l-4 border-[var(--brand-blue)] pl-6 mb-8">
              "We believe that true education goes beyond the classroom. It's about shaping global citizens who are ready to lead and innovate in an ever-changing world. Our commitment is to provide an environment where every student can discover their potential and make a lasting impact."
            </blockquote>
            <div>
              <p className="font-bold text-[var(--ink)] text-lg">Dr. Alexander Mitchell</p>
              <p className="text-sm text-[var(--brand-blue)] font-medium">Managing Director, TSHE Campus</p>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="rounded-xl overflow-hidden shadow-2xl relative h-[500px]">
              <Image 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Managing Director" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function CoreValues() {
  const values = [
    {
      icon: <BookOpen className="w-8 h-8 text-[var(--brand-red)]" />,
      title: "Excellence in Research",
      desc: "Pushing the boundaries of knowledge through innovative research and discovery."
    },
    {
      icon: <Globe2 className="w-8 h-8 text-[var(--brand-red)]" />,
      title: "Global Perspective",
      desc: "Fostering an inclusive community that embraces diverse cultures and ideas."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-[var(--brand-red)]" />,
      title: "Innovation & Leadership",
      desc: "Developing the next generation of leaders equipped to solve complex challenges."
    }
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-center text-[var(--ink)] mb-16">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {values.map((v, i) => (
            <FadeIn key={i} className="text-center group">
              <div className="mx-auto w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {v.icon}
              </div>
              <h3 className="text-xl font-bold text-[var(--ink)] mb-4">{v.title}</h3>
              <p className="text-[var(--muted)] leading-relaxed">{v.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function UniversityLeadership() {
  const leaders = [
    { name: "Dr. Sarah Jenkins", title: "Dean of Academic Affairs", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Prof. Michael Chang", title: "Head of Research", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Dr. Elena Rodriguez", title: "Director of International Relations", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" }
  ];

  return (
    <section className="bg-[var(--soft)] py-24 border-t border-[var(--line)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] mb-16">University Leadership</h2>
        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {leaders.map((leader, i) => (
            <FadeIn key={i} className="flex flex-col items-center">
              <Image 
                src={leader.img} 
                alt={leader.name} 
                width={192}
                height={192}
                sizes="192px"
                className="w-48 h-48 rounded-full object-cover mb-6 shadow-lg border-4 border-white" 
              />
              <h3 className="text-xl font-bold text-[var(--ink)]">{leader.name}</h3>
              <p className="text-[var(--brand-blue)] font-medium mt-2">{leader.title}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorldClassFacilities() {
  const facilities = [
    { title: "Central Library", img: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "Student Center", img: "https://images.unsplash.com/photo-1523580494112-011145196f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "Sports Complex", img: "https://images.unsplash.com/photo-1526676037777-05a232554f77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "Research Labs", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "Medical Center", img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "Innovation Hub", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)]">World-Class Facilities</h2>
          <p className="mt-4 text-[var(--muted)] max-w-2xl mx-auto">
            Experience our state-of-the-art campus designed to support your academic journey and personal growth.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {facilities.map((f, i) => (
            <div key={i} className="relative h-64 group overflow-hidden rounded-xl">
              <Image 
                src={f.img} 
                alt={f.title} 
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white font-bold text-xl drop-shadow-md">{f.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StartJourneyCTA() {
  return (
    <section className="bg-[var(--brand-blue)] text-white py-20 text-center">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight mb-6">Start Your Journey Today</h2>
        <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
          Join a community of forward-thinkers and take the first step towards a successful career and a transformative life experience.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/apply" className="bg-[var(--brand-red)] text-white px-8 py-3 rounded-sm font-bold hover:bg-red-700 transition-colors shadow-sm">
            Apply Now
          </Link>
          <Link href="/contact" className="bg-transparent border border-white text-white px-8 py-3 rounded-sm font-bold hover:bg-white/10 transition-colors shadow-sm">
            Contact Admissions
          </Link>
        </div>
      </div>
    </section>
  );
}

