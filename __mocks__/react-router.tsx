import type { ReactElement, ReactNode } from 'react';

interface ChildrenProps {
  children?: ReactNode;
}

interface LinkProps extends ChildrenProps {
  [key: string]: unknown;
}

export const BrowserRouter = ({ children }: ChildrenProps): ReactElement => (
  <div data-testid='router'>{children}</div>
);

export const Routes = ({ children }: ChildrenProps): ReactElement => (
  <div data-testid='routes'>{children}</div>
);

export const Route = ({ element }: { element: ReactNode }): ReactNode =>
  element;

export const Navigate = (): ReactElement => (
  <div data-testid='navigate'>Navigate to Home</div>
);

export const NavLink = ({ children, ...props }: LinkProps): ReactElement => (
  <a data-testid='navlink' {...props}>
    {children}
  </a>
);

export const Link = ({ children, ...props }: LinkProps): ReactElement => (
  <a data-testid='link' {...props}>
    {children}
  </a>
);

export const useLocation = (): { pathname: string } => ({ pathname: '/' });

export const useMatch = (): null => null;
