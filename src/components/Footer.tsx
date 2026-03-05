const Footer = () => {
  return (
    <footer className="py-8 border-t border-border/40">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs font-semibold tracking-wide">
            Lovable × SEP × AI@UCI
          </span>
          <div className="text-xs text-muted-foreground">
            © 2025 MVP Workshop · UC Irvine
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
