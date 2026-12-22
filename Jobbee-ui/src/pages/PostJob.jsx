import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { createJob, getJobById, updateJob } from '../services/apiServices'


export default function CreateJob() {
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [jobType, setJobType] = useState('Permanent')
  const [industry, setIndustry] = useState('Information Technology')
  const [minEducation, setMinEducation] = useState('Bachelors')
  const [experience, setExperience] = useState('No Experience')
  const [position, setPosition] = useState(1)
  const [salary, setSalary] = useState('')
  const [lastDate, setLastDate] = useState('')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditMode = Boolean(id)

  // Load existing job data when editing
  useEffect(() => {
    if (!isEditMode) return

    async function loadJob() {
      setIsLoading(true)
      try {
        const response = await getJobById(id)
        const job = response.data
        if (job) {
          setTitle(job.title || '')
          setCompany(job.company || '')
          setEmail(job.email || '')
          setAddress(job.address || '')
          setJobType(job.jobType || 'Permanent')
          setIndustry(job.industry?.[0] || 'Information Technology')
          setMinEducation(job.minEducation || 'Bachelors')
          setExperience(job.experience || 'No Experience')
          setPosition(job.position ?? 1)
          setSalary(job.salary ?? '')
          setLastDate(job.lastDate ? job.lastDate.split('T')[0] : '')
          setDescription(job.description || '')
        }
      } catch (err) {
        setError(err.message || 'Failed to load job details.')
      } finally {
        setIsLoading(false)
      }
    }

    loadJob()
  }, [id, isEditMode])


  // create job form submit function
  async function handleSubmit(event) {
    event.preventDefault()
    setError('')


    // 1. Simple validation
    if (!title.trim() || !company.trim() || !email.trim() || !address.trim()) {
      setError('Please fill in title, company, email, and location.')
      return
    }
    if (!salary || Number(salary) <= 0) {
      setError('Please enter a valid salary.')
      return
    }
    if (!description.trim()) {
      setError('Please enter a job description.')
      return
    }


    // build the creaet job data for api matching 
    const jobData = {
      title: title.trim(),
      company: company.trim(),
      email: email.trim(),
      address: address.trim(),
      jobType,
      industry: [industry],
      minEducation,
      experience,
      position: Number(position),
      salary: Number(salary),
      ...(lastDate ? { lastDate } : {}),
      description: description.trim(),
    }

    // clear form after success
    function resetForm() {
      setTitle('')
      setCompany('')
      setEmail('')
      setAddress('')
      setJobType('Permanent')
      setIndustry('Information Technology')
      setMinEducation('Bachelors')
      setExperience('No Experience')
      setPosition(1)
      setSalary('')
      setLastDate('')
      setDescription('')
    }


    setIsLoading(true)
    try {
      const response = isEditMode
        ? await updateJob(id, jobData)
        : await createJob(jobData)

      if (response?.success) {
        alert(isEditMode ? 'Job updated successfully' : 'Job created successfully')
      }
      if (!isEditMode) resetForm()
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(
        err.message ||
        (isEditMode
          ? 'Failed to update job. Please try again.'
          : 'Failed to create job. Please try again.')
      )
    } finally {
      setIsLoading(false)
    }


  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-5 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              {isEditMode ? 'Edit Job' : 'Create Job'}
            </h1>
            <p className="text-xs text-slate-500">
              {isEditMode
                ? 'Update the details below and save your changes'
                : 'Fill in the details below to post a new job'}
            </p>
          </div>

          <Link
            to="/dashboard"
            className="text-sm text-slate-500 hover:text-slate-900"
          >
            Back to Posted Jobs
          </Link>
        </div>

        {error && (
          <p className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Row 1–4: 3-column grid (12 fields fit in 4 compact rows) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-3">
            {/* Job Title */}
            <div>
              <label
                htmlFor="title"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Job Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Backend Developer"
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            {/* Company */}
            <div>
              <label
                htmlFor="company"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Company
              </label>
              <input
                id="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Example Inc."
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            {/* Contact Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Contact Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jobs@example.com"
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="address"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Location
              </label>
              <input
                id="address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. New York, NY"
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            {/* Salary */}
            <div>
              <label
                htmlFor="salary"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Salary
              </label>
              <input
                id="salary"
                type="number"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g. 300000"
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            {/* Job Type */}
            <div>
              <label
                htmlFor="jobType"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Job Type
              </label>
              <select
                id="jobType"
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              >
                <option value="Permanent">Permanent</option>
                <option value="Temporary">Temporary</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            {/* Industry */}
            <div>
              <label
                htmlFor="industry"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Industry
              </label>
              <select
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              >
                <option value="Information Technology">
                  Information Technology
                </option>
                <option value="Business">Business</option>
                <option value="Banking">Banking</option>
                <option value="Telecommunication">Telecommunication</option>
                <option value="others">Others</option>
              </select>
            </div>

            {/* Minimum Education */}
            <div>
              <label
                htmlFor="minEducation"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Minimum Education
              </label>
              <select
                id="minEducation"
                value={minEducation}
                onChange={(e) => setMinEducation(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              >
                <option value="Bachelors">Bachelors</option>
                <option value="Masters">Masters</option>
                <option value="Phd">PhD</option>
              </select>
            </div>

            {/* Experience */}
            <div>
              <label
                htmlFor="experience"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Experience
              </label>
              <select
                id="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              >
                <option value="No Experience">No Experience</option>
                <option value="1 year - 2 years">1 year - 2 years</option>
                <option value="2 year - 5 years">2 years - 5 years</option>
                <option value="5 year+">5 years+</option>
              </select>
            </div>

            {/* Positions */}
            <div>
              <label
                htmlFor="position"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Positions
              </label>
              <input
                id="position"
                type="number"
                min="1"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            {/* Last Date to Apply */}
            <div>
              <label
                htmlFor="lastDate"
                className="block text-s font-medium text-slate-700 mb-1"
              >
                Last Date to Apply
              </label>
              <input
                id="lastDate"
                type="date"
                value={lastDate}
                onChange={(e) => setLastDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Description (Full Width, compact height) */}
          <div>
            <label
              htmlFor="description"
              className="block text-s font-medium text-slate-700 mb-1"
            >
              Job Description
            </label>
            <textarea
              id="description"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the role, responsibilities, and requirements..."
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none resize-none"
            />
          </div>

          {/* Bottom Button Row */}
          <div className="pt-1 flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="cursor-pointer rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors disabled:opacity-60"
            >
              {isLoading
                ? isEditMode
                  ? 'Saving...'
                  : 'Creating job...'
                : isEditMode
                  ? 'Save Changes'
                  : 'Create Job'}
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
