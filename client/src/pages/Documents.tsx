import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FileText } from "lucide-react";

export default function Documents() {
  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <Header currentPath="/documents" />
      <main className="pt-14">
        <div className="bg-black text-white py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-medium tracking-wide">
              DOCUMENTS
            </h1>
            <p className="mt-2 text-gray-400">
              Product documentation, manuals, and resources
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-6">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-xl font-medium text-foreground mb-2">
              Documents Coming Soon
            </h2>
            <p className="text-muted-foreground max-w-md">
              Product manuals, care instructions, warranty information, and technical specifications will be available here.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
