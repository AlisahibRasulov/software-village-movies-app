import React from 'react'

const StoryLine = ({ storyline }) => {
  return (
    <div className="w-full py-8 px-6 md:px-16">
      <h2 className="text-2xl font-bold mb-4">StoryLine</h2>
      <p className="text-gray-300">{storyline}</p>
    </div>
  )
}

export default StoryLine