//'use cache'

import { redirect } from 'next/navigation'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import Handlers from '@/handlers/Handlers'
import GlassPanel from '@/components/GlassPanel/GlassPanel'
import RiseIn from '@/components/RiseIn/RiseIn'
import ProjectLinks from '@/components/ProjectCard/ProjectLinks'
import ProjectTags from '@/components/ProjectCard/ProjectTags'

interface ProjectPageProps {
  params: Promise<{ id: string }>
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await Handlers.getProject((await params).id)
  if (!project) {
    redirect('/404')
  }

  return (
    <>
      <Navbar />
      <section className="min-h-screen px-6 pt-32 pb-16">
        <div className="mx-auto w-full md:w-[75%] lg:w-[55%] flex flex-col items-center gap-6">
          <RiseIn as="p" className="m-0 uppercase text-xs sm:text-sm tracking-[0.35em] text-dusk-rose/80">
            A closer look
          </RiseIn>
          <RiseIn delay={150}>
            <h1 className="font-display text-5xl md:text-7xl font-semibold text-center m-0 [text-shadow:0_0_18px_rgba(255,214,230,0.45),0_0_50px_rgba(160,140,255,0.35)]">
              {project.projectName}
            </h1>
          </RiseIn>
          <RiseIn delay={300} className="w-full">
            <GlassPanel className="overflow-hidden p-2">
              <img
                src={`/${project.image}`}
                alt={project.projectName}
                width={600}
                height={450}
                className="w-full h-auto rounded-2xl"
              />
            </GlassPanel>
          </RiseIn>
          <RiseIn delay={450} className="w-full">
            <GlassPanel className="bg-dusk-ink/35 p-6 md:p-10 flex flex-col gap-5">
              <ProjectTags tags={project.tags} />
              <ProjectLinks liveUrl={project.liveUrl} githubUrl={project.githubUrl} />
              <p className="m-0 whitespace-pre-line text-starlight/85 leading-relaxed">
                {project.description}
              </p>
            </GlassPanel>
          </RiseIn>
        </div>
      </section>
      <Footer />
    </>
  )
}
