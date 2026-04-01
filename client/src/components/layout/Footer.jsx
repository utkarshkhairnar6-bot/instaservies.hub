import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-primary/5 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-foreground/60">
          &copy; {new Date().getFullYear()} InstaService Hub. All rights reserved.
        </div>
        <div className="flex gap-4 text-sm text-foreground/60">
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
