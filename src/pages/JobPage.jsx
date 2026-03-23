import { useLoaderData, Link, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";

const JobPage = ({ deleteJob }) => {
  const navigate = useNavigate();
  const job = useLoaderData();

  const onDeleteClick = (jobId) => {
    const confirm = window.confirm("Are you sure you want to delete this job?");

    if (!confirm) return;

    deleteJob(jobId);

    navigate("/jobs");
  };

  return (
    <>
      {/* Back Button */}
      <section>
        <div className="container m-auto py-6 px-6">
          <Link
            to="/jobs"
            className="text-indigo-500 hover:text-indigo-600 flex items-center"
          >
            <FaArrowLeft className="mr-2" />
            Back to Job Listings
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-indigo-50">
        <div className="container m-auto py-10 px-6">
          {/* Fixed Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* LEFT SIDE */}
            <main className="md:col-span-2">
              {/* Job Header */}
              <div className="bg-white p-6 rounded-lg shadow-md text-center md:text-left">
                <div className="text-gray-500 mb-4">{job.type}</div>

                <h1 className="text-3xl font-bold mb-4">{job.title}</h1>

                <div className="flex items-center justify-center md:justify-start text-gray-500 mb-4">
                  <FaMapMarker className="text-orange-700 mr-2" />
                  <span className="text-orange-700">{job.location}</span>
                </div>
              </div>

              {/* Job Details */}
              <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                <h3 className="text-indigo-800 text-lg font-bold mb-6">
                  Job Description
                </h3>

                <p className="mb-4">{job.description}</p>

                <h3 className="text-indigo-800 text-lg font-bold mb-2">
                  Salary
                </h3>

                <p className="mb-4">{job.salary} / Year</p>
              </div>
            </main>

            {/* RIGHT SIDE */}
            <aside className="md:col-span-1">
              {/* Company Info */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-6">Company Info</h3>

                <h2 className="text-2xl font-semibold">{job.company.name}</h2>

                <p className="my-2 text-gray-700">{job.company.description}</p>

                <hr className="my-4" />

                <h3 className="text-lg font-semibold">Contact Email:</h3>

                <p className="my-2 bg-indigo-100 p-2 font-bold rounded">
                  {job.company.contactEmail}
                </p>

                <h3 className="text-lg font-semibold">Contact Phone:</h3>

                <p className="my-2 bg-indigo-100 p-2 font-bold rounded">
                  {job.company.contactPhone}
                </p>
              </div>

              {/* Manage Job */}
              <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                <h3 className="text-xl font-bold mb-6">Manage Job</h3>

                <Link
                  to={`/edit-job/${job.id}`}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white text-center font-bold py-2 px-4 rounded-full w-full block"
                >
                  Edit Job
                </Link>

                <button
                  onClick={() => onDeleteClick(job.id)}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full w-full mt-4 block"
                >
                  Delete Job
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default JobPage;
