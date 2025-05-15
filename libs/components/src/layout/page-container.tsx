interface PageContainerProps {
  children: React.ReactNode;
}
export const PageContainer = ({ children }: PageContainerProps) => {
  return (
    <div className="flex-1 md:m-4 bg-white p-4 lg:p-10 rounded-md shadow-sm">
      {children}
    </div>
  );
};
