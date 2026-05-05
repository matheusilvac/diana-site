const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-background-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-2xl font-bold text-primary">DIANA</span>
          </div>
          <div className="text-foreground-secondary">
            © 2025 DIANA. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
