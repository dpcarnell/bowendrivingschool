const Home: React.FC = () => {
  // ADD MESSAGE TITLE HERE
  const messageTitle = "";
  // ADD MESSAGE CONTENT HERE
  const messageContent = "";
  return (
    <div className="flex flex-col items-center justify-start min-h-[60vh] lg:items-start lg:justify-start">
      <div className="home-content w-full max-w-4xl lg:max-w-md p-12 lg:p-8 text-center lg:text-left lg:ml-8 lg:mt-8">
        <h1 className="text-4xl lg:text-3xl font-bold text-gray-900 mb-6 lg:mb-4">
          Welcome to Bowen Driving School
        </h1>
        <p className="text-xl lg:text-lg text-gray-600">
          Professional driving lessons in Bowen, Queensland
        </p>
      </div>

      {/* Commented out seasonal notices - can be uncommented as needed */}

      <div className="home-message flex flex-col items-center justify-center w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg lg:ml-8 lg:mt-8">
        <div className="main-header-message text-2xl font-bold mb-4">
          Merry Christmas Everyone!
        </div>
        <div className="message-content text-center text-lg">
          Bowen Driving School will be closed from 11th December 2026 until
          early February 2027. A new lesson schedule will be available in
          January. All the best, David.
        </div>
      </div>

      {messageTitle && messageContent && (
        <div className="home-message2 w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg">
          <div className="main-header-message2 text-xl font-bold mb-4 text-center">
            {messageTitle}
          </div>
          <div className="message-content2 text-center mb-4 text-lg">
            {messageContent}
          </div>
          <div className="message-sub-text2 text-center text-base">
            Call or text 0487397625 if you have any questions!
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
