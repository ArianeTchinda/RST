import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  return (
    <div className="bg-[#F5F7FA] border-b border-[#E2E8F0] py-3 mt-20">
      <div className="section-container">
        <ol className="flex items-center space-x-2 text-sm text-[#64748B]">
          <li>
            <Link to="/" className="flex items-center hover:text-[#1E5AA8] transition-colors">
              <Home className="w-4 h-4" />
            </Link>
          </li>
          {pathnames.map((value, index) => {
            const isLast = index === pathnames.length - 1;
            const to = `/${pathnames.slice(0, index + 1).join('/')}`;
            const title = value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');

            return (
              <li key={to} className="flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 text-[#CBD5E1]" />
                {isLast ? (
                  <span className="font-semibold text-[#123B72]">{title}</span>
                ) : (
                  <Link to={to} className="hover:text-[#1E5AA8] transition-colors">
                    {title}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
