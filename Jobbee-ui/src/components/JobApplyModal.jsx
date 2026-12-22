import { useState } from 'react'
import { applyJob } from '../services/apiServices' // replace with your actual function name

export default function ApplyJobModal({ job, onClose, onApplied }) {
    const [file, setFile] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    function handleFileChange(event) {
        setError('')
        const selectedFile = event.target.files?.[0]
        if (!selectedFile) return

        const allowedExtensions = ['.pdf', '.doc', '.docx']
        const fileName = selectedFile.name.toLowerCase()
        const isValid = allowedExtensions.some((ext) => fileName.endsWith(ext))

        if (!isValid) {
            setError('Please upload a PDF, DOC, or DOCX file only.')
            setFile(null)
            event.target.value = ''
            return
        }

        setFile(selectedFile)
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        setSuccess('')

        if (!file) {
            setError('Please attach your resume/document before submitting.')
            return
        }

        setIsLoading(true)

        try {
            await applyJob(job._id, file)
            onApplied?.(job._id)
            setSuccess('Application submitted successfully!')
            alert('Application submitted successfully!')
            onClose(false)
            setFile(null)
        } catch (err) {
            setError(err.message || 'Failed to apply. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50 px-4 flex items-center justify-center">
            <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-lg p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                            Apply for {job.title}
                        </h2>
                        <p className="text-xs text-slate-500">{job.company}</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-700 text-lg leading-none cursor-pointer"
                    >
                        ×
                    </button>
                </div>

                {error && (
                    <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* File Input */}
                    <div>
                        <label
                            htmlFor="resume-file"
                            className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                            Attach Document (PDF or DOC)
                        </label>
                        <input
                            id="resume-file"
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-1 file:text-xs file:font-medium file:text-slate-800 hover:file:bg-slate-200"
                        />
                        {file && (
                            <p className="mt-1.5 text-xs text-slate-500">
                                Selected: <span className="font-medium text-slate-700">{file.name}</span>
                            </p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading || Boolean(success)}
                            className="cursor-pointer rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isLoading ? 'Submitting...' : 'Submit'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
