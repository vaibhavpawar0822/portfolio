const Footer = () => {
  return (
    <footer className="border-t border-black/10 bg-white/90 py-12 px-6 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:justify-between">
        <div className="max-w-xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-stone">Vaibhav Pawar</p>
          <p className="text-base leading-7 text-stone">
            Senior WordPress Developer and Web Project Manager. Building premium, fast, and SEO-ready websites with a polished production process.
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-stone">Navigation</p>
            <ul className="mt-5 space-y-3 text-sm text-ink">
              <li><a href="#work" className="transition hover:text-stone">Work</a></li>
              <li><a href="#about" className="transition hover:text-stone">About</a></li>
              <li><a href="#experience" className="transition hover:text-stone">Experience</a></li>
              <li><a href="#contact" className="transition hover:text-stone">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-stone">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-ink">
              <li><a href="mailto:work.vaibhavpawar@gmail.com" className="transition hover:text-stone">work.vaibhavpawar@gmail.com</a></li>
              <li><a href="tel:+917559232325" className="transition hover:text-stone">+91 75592 32325</a></li>
              <li><a href="https://www.linkedin.com/in/vaibhav-pawar-893741195/" target="_blank" rel="noreferrer" className="transition hover:text-stone">Visit profile</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-stone">Details</p>
            <p className="mt-5 text-sm leading-7 text-stone">All projects completed under Webworx India, delivering modern WordPress websites with strong UX and reliable performance.</p>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-black/10 pt-8 text-sm text-stone">
        © {new Date().getFullYear()} Vaibhav Pawar. Crafted for a premium web presence.
      </div>
    </footer>
  );
};

export default Footer;
