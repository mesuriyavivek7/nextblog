import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AuthButton from "@/components/auth-button";
import PostCard from "@/components/post-card";

export default function Home() {
  const isAdmin = true 
  const loading = false 
  const posts: any = [
    {
      id:1,
      name:"vivek"
    }
  ]
  return (
  <div className="min-h-screen bg-background ">
    <header className="border-b flex justify-center items-center">
      <div className="container max-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
           Simple Blog
        </Link>
        <div className="flex items-center space-x-4">
          {
            isAdmin && (
              <Button asChild>
                <Link href="/admin/create">
                  <PlusCircle className="h-4 w-4 mr-2">
                  </PlusCircle>
                  New Post
                </Link>
              </Button>
            )
          }
          <AuthButton></AuthButton>
        </div>
      </div>
    </header>

    <main className="container mx-auto px-4 py-8">
       <div className="max-w-2xl mx-auto space-y-8">
         <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">Welcome to simple Blog</h1>
          <p className="text-muted-foreground">
             A clean, function blog focused on great content
          </p>
         </div>
       </div>

       {
        loading ? (
          <div className="text-center mt-4">Loading Posts...</div>
        ) : posts.length === 0 ? (
          <div className="text-center text-muted-foreground">
            No Posts Yet. {isAdmin && "Create your first post!"}
          </div>
        ) : (
          <div className="mt-4">
            {
              posts.map((post:any) => (
                <PostCard key={post.id}></PostCard>
              ))
            }
          </div>
        )
       }
    </main>
  </div>
  );
}
