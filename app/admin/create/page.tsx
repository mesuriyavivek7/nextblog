import { Button } from '@/components/ui/button'
import { ArrowLeft, Eye, Link } from 'lucide-react'
import React, { useState } from 'react'

type Props = {}

const CreatePostPage = (props: Props) => {
  const [preview, setPreview] = useState(false)
  return (
    <div className='min-h-screen bg-background'>
      <header className='border-b'>
        <div className='container mx-auto px-4 py-4'>
          <Button variant={"ghost"} asChild>
            <Link href='/'>
              <ArrowLeft className='h-4 w-4 mr-2'/>
              Back To Home
            </Link>
          </Button>
        </div>
      </header>

      <main className='container mx-auto px-4 py-8'>
        <div className='max-w-4xl mx-auto'>
          <div className='flex items-center justify-between mb-8'>
            <h1 className='text-3xl font-bold'>Create New Post</h1>
            <Button variant={"outline"} onClick={()=>setPreview(!preview)}>
              <Eye className='h-4 w-4 mr-2'></Eye>
              {preview ? "Edit" : "Preview"}
            </Button>
          </div>
        </div>
        
      </main>

    </div>
  )
}

export default CreatePostPage