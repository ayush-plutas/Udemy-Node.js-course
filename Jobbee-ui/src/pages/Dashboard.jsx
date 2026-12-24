import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import { getAllJobs, publishedJobs, deleteJob, appliedJobs } from "../services/apiServices";
import { useAuthStore } from '../store/authStore'

export default function Dashboard() {

    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')
    const user = useAuthStore((state) => state.user)

    const [appliedJobIds, setAppliedJobIds] = useState([]);

    useEffect(() => {
        if (user.role === 'user') {

            async function loadJobs() {

                const [jobsRes, appliedRes] = await Promise.all([
                    getAllJobs(),
                    appliedJobs(),
                ]);
                setJobs(jobsRes.data || []);
                setAppliedJobIds((appliedRes.data || []).map((job) => job._id));

                try {
                    const response = await getAllJobs()
                    setJobs(response.data || [])

                } catch (err) {
                    setError(err.message || 'Failed to load jobs..')

                } finally {
                    setIsLoading(false)
                }
            }


            loadJobs()
        } else {
            async function loadPublishedJobs() {
                try {
                    const response = await publishedJobs()
                    setJobs(response.data || [])

                } catch (err) {
                    setError(err.message || 'Failed to load jobs..')

                } finally {
                    setIsLoading(false)
                }
            }


            loadPublishedJobs()
        }
    }, [])

    async function handleDeleteJob(jobId) {
        const confirmed = window.confirm('Are you sure you want to delete this job?')
        if (!confirmed) return

        try {
            await deleteJob(jobId)
            // Remove the deleted job from state so the card disappears immediately
            setJobs((prevJobs) => prevJobs.filter((job) => job._id !== jobId))
        } catch (err) {
            setError(err.message || 'Failed to delete job.')
        }
    }

    // this function adds a applied jobid in the aplied job ids state 
    function handleJobApplied(jobId) {
        setAppliedJobIds((prev) => [...prev, jobId]);
    }



    return (
        <div className="min-h-screen bg-slate-50">
            {/* <Navbar /> */}

            <main className="max-w-6xl mx-auto px-4 py-8">
                <h1 className="text-2xl font-semibold text-slate-900 mb-6">
                    {user.role === 'user' ? 'Available Jobs' : 'Posted Jobs'}
                </h1>

                {isLoading && <p className="text-slate-500">Loading jobs...</p>}
                {error && <p className="text-red-600">{error}</p>}
                { jobs.length===0 && <p>You have not posted any jobs yet...</p>}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {jobs.map((job) => (
                        <JobCard key={job._id} job={job} onDelete={handleDeleteJob} isApplied={appliedJobIds.includes(job._id)} onApplied={handleJobApplied} />
                    ))}
                </div>
            </main>
        </div>
    );
}


