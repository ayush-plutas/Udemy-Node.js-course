import { useEffect, useState } from "react";
import JobCard from "../components/JobCard"
import { appliedJobs } from "../services/apiServices"

export function AppliedJobs() {

  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    async function loadAppliedJobs() {

      try {
        const response = await appliedJobs();
        setJobs(response.data || []);


      } catch (err) {
        setError(err.message || 'Failed to load applied jobs..')
      } finally {
        setIsLoading(false)
      }

    }
    loadAppliedJobs()

  }, [])



  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold text-slate-900 mb-6">
          Applied Jobs
        </h1>

        {isLoading &&  <p className="text-slate-500">Loading applied jobs...</p>}
        {error && <p className="text-red-600">{error}</p>}
        { jobs.length===0 && !isLoading && <p>You have not applied for any jobs yet...</p>  }
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} isApplied />
          ))}
        </div>
      </main>
    </div>
  )
}