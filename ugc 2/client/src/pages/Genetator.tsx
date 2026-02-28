import React, { useState } from "react"
import Title from "../components/Title"
import UploadZone from "../components/UploadZone"
import { RectangleHorizontalIcon, RectangleVerticalIcon } from "lucide-react"
import { PrimaryButton } from "../components/Buttons"

const Generator = () => {
  const [name, setName] = useState("")
  const [productName, setProductName] = useState("")
  const [productDescription, setProductDescription] = useState("")
  const [aspectRatio, setAspectRatio] = useState("9:16")
  const [productImage, setProductImage] = useState<File | null>(null)
  const [modelImage, setModelImage] = useState<File | null>(null)
  const [userPrompt, setUserPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "product" | "model"
  ) => {
    if (e.target.files && e.target.files[0]) {
      if (type === "product") setProductImage(e.target.files[0])
      else setModelImage(e.target.files[0])
    }
  }

  const handleGenerate = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    if (!productImage || !modelImage) {
      alert("Please upload both Product and Model images")
      return
    }

    setIsGenerating(true)

    // TODO: API CALL HERE
    await new Promise((res) => setTimeout(res, 2000))

    setIsGenerating(false)
  }

  return (
    <div className="min-h-screen text-white p-6 md:p-12 mt-28">
      <form
        onSubmit={handleGenerate}
        className="max-w-4xl mx-auto mb-40"
      >
        <Title
          heading="Creating In-Context Image"
          description="Upload your model and product images to generate stunning UGC, short-form videos and social media posts"
        />

        <div className="flex gap-20 max-sm:flex-col items-start justify-between">
          {/* LEFT COLUMN */}
          <div className="flex flex-col w-full sm:max-w-60 gap-8 mt-8 mb-12">
            <UploadZone
              label="Product Image"
              file={productImage}
              onClear={() => setProductImage(null)}
              onChange={(e) => handleFileChange(e, "product")}
            />

            <UploadZone
              label="Model Image"
              file={modelImage}
              onClear={() => setModelImage(null)}
              onChange={(e) => handleFileChange(e, "model")}
            />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex-1 mt-8">
            <div className="mb-4 text-gray-300">
              <label className="block text-sm mb-2">Project Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name your project"
                required
                className="w-full bg-white/5 rounded-lg border border-white/10 p-3 outline-none"
              />
            </div>

            <div className="mb-4 text-gray-300">
              <label className="block text-sm mb-2">Product Name</label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Product name"
                required
                className="w-full bg-white/5 rounded-lg border border-white/10 p-3 outline-none"
              />
            </div>

            <div className="mb-4 text-gray-300">
              <label className="block text-sm mb-2">
                Product Description
                <span className="text-xs text-violet-400"> (optional)</span>
              </label>
              <textarea
                rows={4}
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                placeholder="Enter product description"
                className="w-full bg-white/5 rounded-lg border border-white/10 p-4 text-sm outline-none resize-none"
              />
            </div>

            <div className="mb-4 text-gray-300">
              <label className="block text-sm mb-2">Aspect Ratio</label>
              <div className="flex gap-3">
                <RectangleVerticalIcon
                  onClick={() => setAspectRatio("9:16")}
                  className={`p-2.5 size-12 rounded cursor-pointer transition-all
                    ${aspectRatio === "9:16"
                      ? "bg-white/10 ring-2 ring-violet-500/50"
                      : "bg-white/5"
                    }`}
                />

                <RectangleHorizontalIcon
                  onClick={() => setAspectRatio("16:9")}
                  className={`p-2.5 size-12 rounded cursor-pointer transition-all
                    ${aspectRatio === "16:9"
                      ? "bg-white/10 ring-2 ring-violet-500/50"
                      : "bg-white/5"
                    }`}
                />
              </div>
            </div>

            <div className="mb-4 text-gray-300">
              <label className="block text-sm mb-2">
                User Prompt
                <span className="text-xs text-violet-400"> (optional)</span>
              </label>
              <textarea
                rows={4}
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="Describe how you want the narration"
                className="w-full bg-white/5 rounded-lg border border-white/10 p-4 text-sm outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* GENERATE BUTTON */}
        <div className="flex justify-center mt-12">
          <PrimaryButton disabled={isGenerating}>
            {isGenerating ? "Generating..." : "Generate"}
          </PrimaryButton>
        </div>
      </form>
    </div>
  )
}

export default Generator
