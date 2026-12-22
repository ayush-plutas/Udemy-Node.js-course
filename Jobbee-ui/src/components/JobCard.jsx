import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import ApplyJobModal from '../components/JobApplyModal'
import { useState } from 'react'

export default function JobCard({ job, onDelete, isApplied, onApplied  }) {
  const user = useAuthStore((state) => state.user)
  const isEmployer = user?.role === 'employer'
  const [showApplyModal, setShowApplyModal] = useState(false)


  function formatDate(dateString) {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }



  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between shadow-sm hover:border-slate-300 transition-colors">
      <div>
        {/* Top Row: Title, Company & Job Type Badge */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {job.title}
            </h2>
            <p className="text-sm text-slate-600">{job.company}</p>
          </div>

          <span className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {job.jobType}
          </span>
        </div>

        {/* Short Description */}
        <p className="mt-3 text-sm text-slate-600 line-clamp-2">
          {job.description}
        </p>

        {/* Key Details Grid */}
        <div className="mt-4 grid grid-cols-2 gap-y-2 gap-x-3 text-xs text-slate-600">
          <div>
            <span className="font-medium text-slate-800">Location:</span>{' '}
            {job.address}
          </div>
          <div>
            <span className="font-medium text-slate-800">Salary:</span>{' '}
            {job.salary?.toLocaleString()}
          </div>
          <div>
            <span className="font-medium text-slate-800">Experience:</span>{' '}
            {job.experience}
          </div>
          <div>
            <span className="font-medium text-slate-800">Education:</span>{' '}
            {job.minEducation}
          </div>
          <div>
            <span className="font-medium text-slate-800">Positions:</span>{' '}
            {job.position}
          </div>
          <div>
            <span className="font-medium text-slate-800">Industry:</span>{' '}
            {job.industry?.join(', ')}
          </div>
        </div>

        {/* Contact & Dates */}
        <div className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-xs text-slate-500">
          <p>
            <span className="font-medium text-slate-700">Contact:</span>{' '}
            {job.email}
          </p>
          <div className="flex items-center justify-between">
            <span>Posted: {formatDate(job.postingDate)}</span>
            <span>Apply by: {formatDate(job.lastDate)}</span>
          </div>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      {isEmployer ? (
        <div className="mt-5 flex gap-3">
          <Link
            to={`/job/edit/${job._id}`}
            className="flex-1 text-center cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors"
          >
            Edit Job
          </Link>
          <button
            onClick={() => onDelete(job._id)}
            type="button"
            className="flex-1 cursor-pointer rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-500 hover:text-white hover:border-red-600 transition-colors"
          >
            Delete Job
          </button>
        </div>
      ) : isApplied ? (
        <button
          type="button"
          disabled
          className="mt-5 w-full cursor-not-allowed rounded-lg bg-slate-500 px-4 py-2 text-sm font-medium text-white transition-colors"
        >
          Already Applied
        </button>
      )
        : (
          <button
            type="button"
            onClick={() => setShowApplyModal(true)}
            className="mt-5 w-full cursor-pointer rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
          >
            Apply
          </button>

        )}
      {showApplyModal && (
        <ApplyJobModal job={job} onClose={() => setShowApplyModal(false)} onApplied={onApplied} />
      )}
    </div>
  )
}
