import Sidebar from "./Sidebar";
import PageContainer from "./PageContainer";

function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <PageContainer>{children}</PageContainer>
    </div>
  );
}

export default AppLayout;