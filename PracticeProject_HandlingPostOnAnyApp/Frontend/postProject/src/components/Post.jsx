
import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Post = () => {
  const navigate = useNavigate();

  async function handleReset(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    try {
      const res = await axios.post(
        'http://localhost:3000/post',
        formData
      );

      console.log(res.data);
      navigate('/Feed');

    } catch (error) {
      console.log('Upload Error:', error);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-6">
          Create a Post
        </h1>

        <form
          className="flex flex-col gap-4"
          onSubmit={handleReset}
        >
          <div className="flex flex-col gap-2">
            <label className="font-medium text-gray-700">
              Upload Image
            </label>

            <input
              type="file"
              name="image"
              accept="image/*"
              required
              className="border border-gray-300 rounded-lg p-3 cursor-pointer"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-medium text-gray-700">
              Caption
            </label>

            <input
              type="text"
              name="caption"
              placeholder="Write something..."
              required
              className="border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Post
          </button>

        </form>
      </div>
    </div>
  );
};

export default Post;
