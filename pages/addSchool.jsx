import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import SchoolForm from '../components/SchoolForm';

export default function AddSchool() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    
    try {
      const imageFormData = new FormData();
      imageFormData.append('image', formData.imageFile);

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: imageFormData,
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResult.success) {
        throw new Error(uploadResult.message || 'Failed to upload image');
      }

      
      const schoolData = {
        name: formData.name,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        contact: formData.contact,
        email_id: formData.email_id,
        image: uploadResult.data.imagePath,
        website: formData.website,
      };

      const schoolResponse = await fetch('/api/schools', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(schoolData),
      });

      const schoolResult = await schoolResponse.json();

      if (!schoolResult.success) {
        throw new Error(schoolResult.message || 'Failed to add school');
      }

    } catch (error) {
      console.error('Error adding school:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Add School - School Management System</title>
        <meta name="description" content="Add a new school to the management system" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">
                  School Management System
                </h1>
              </div>
              <nav className="flex space-x-4">
                <Link
                  href="/addSchool"
                  className="text-primary-600 font-medium px-3 py-2 rounded-md bg-primary-50"
                >
                  Add School
                </Link>
                <Link
                  href="/showSchools"
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
                >
                  View Schools
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-4">
                <li>
                  <Link href="/showSchools" className="text-gray-500 hover:text-gray-700">
                    Schools
                  </Link>
                </li>
                <li>
                  <svg
                    className="flex-shrink-0 h-4 w-4 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </li>
                <li>
                  <span className="text-gray-900 font-medium">Add School</span>
                </li>
              </ol>
            </nav>
          </div>

          <SchoolForm onSubmit={handleSubmit} isLoading={isLoading} />
        </main>

        <footer className="bg-white border-t mt-12">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm text-gray-500">
              © 2025 School Management System. Built by Sanjay Kirti.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
