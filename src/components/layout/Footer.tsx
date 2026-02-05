import { Link } from "react-router-dom";
import { BookOpen, Github, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-border/40 bg-secondary/30">
      <div className="container-page py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg tracking-tight">
                MarxLenin <span className="text-primary">Insight</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Ứng dụng ôn tập Triết học Mác-Lênin dành cho sinh viên đại học Việt Nam. 
              Học nhanh, hiểu sâu.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">Tài liệu tham khảo</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Giáo trình Triết học Mác-Lênin (Bộ GD&ĐT)
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Marx-Engels Toàn tập
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Lenin Toàn tập
                </a>
              </li>
            </ul>
          </div>

          {/* Credit */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">Về dự án</h4>
            <p className="text-sm text-muted-foreground">
              Project cuối kỳ môn Triết học Mác-Lênin
            </p>
            <p className="text-sm font-medium">
              Thực hiện: <span className="text-primary">Lê Minh</span>
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-4 h-4" />
              Source code
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/40">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 MarxLenin Insight. Được xây dựng với ❤️ cho sinh viên Việt Nam.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
