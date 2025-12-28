'use client'

import React, { useState } from 'react'
import style from './createPost.module.scss'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/navigation'
import { updateSingleBlogsApi } from '@/app/redux/slices/blogFormSlice'

import EditorTiptap from './EditorTiptap'
const CreatePostForm = ({
    category,
    setCategory,
    updateBlogDetails,
    setInput,
    input,
    content,
    setContent,
    inputHandler,
    handleSubmit,
    setImage,
    status,
}) => {
    const router = useRouter()
    const dispatch = useDispatch()
    const [isActive, setIsActive] = useState(false)
    const unique = ['react', 'nextjs', 'nodejs', 'css']


    const saveUpdateBlog = () => {
        const { title } = input

        dispatch(
            updateSingleBlogsApi({
                id: updateBlogDetails?._id,
                title,
                content,
                category,
            })
        )

        setInput({ title: '' })
        setContent('')
        router.push('/')
    }

    return (
        <div className="flex flex-col gap-6">
            <label className="text-gray-800">Blog Title</label>
            <input type="text"
                name="title"
                value={input.title}
                placeholder="Title"
                onChange={inputHandler}
                className="border p-2"
            />

            <div className={style.dropdown_container}>
                <label className="text-gray-800">Blog Category</label>

                <div
                    className={style.dropdown}
                    onClick={() => setIsActive(!isActive)}
                >
                    <div className={style.dropdown_btn}>
                        {category || 'Select Blog Category'}
                    </div>

                    {isActive && (
                        <div className={style.dropdown_content}>
                            {unique.map((option, idx) => (
                                <div
                                    key={idx}
                                    className={style.dropdown_item}
                                    onClick={() => {
                                        setCategory(option)
                                        setIsActive(false)
                                    }}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <input type="file"
                name="image"
                onChange={(e) => setImage(e.target.files[0])}
                className="
          block w-full text-sm text-slate-500
          file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-semibold
          file:bg-violet-50 file:text-violet-700
          hover:file:bg-violet-100
        "
            />

            <EditorTiptap content={content} setContent={setContent} updateBlogDetails={updateBlogDetails} />


            {updateBlogDetails?._id ? (
                <button
                    className="bg-indigo-500 p-2 text-white"
                    onClick={saveUpdateBlog}
                >
                    Update
                </button>
            ) : (
                <button
                    className="bg-indigo-500 p-2 text-white"
                    onClick={handleSubmit}
                >
                    create
                </button>
            )}
        </div>
    )
}

export default CreatePostForm
