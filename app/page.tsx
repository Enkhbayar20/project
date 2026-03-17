import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import ProjectCard from "../components/ProjectCard"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <section className="grid md:grid-cols-3 gap-6 p-10">

        <ProjectCard
          title="Login System"
          desc="Secure authentication project"
        />

        <ProjectCard
          title="Data Analytics"
          desc="Prediction model using R"
        />

        <ProjectCard
          title="Graphics Shader"
          desc="Blinn-Phong lighting implementation"
        />

      </section>

    </main>
  )
}