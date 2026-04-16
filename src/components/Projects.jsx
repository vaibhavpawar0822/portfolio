import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard.jsx';

const Projects = ({ projects, onOpen }) => {
  return (
    <div className="mt-12 grid gap-8 md:grid-cols-2">
      {projects.map((project, index) => (
        <motion.div
          key={project.url}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: index * 0.04 }}
        >
          <ProjectCard project={project} onOpen={onOpen} />
        </motion.div>
      ))}
    </div>
  );
};

export default Projects;
