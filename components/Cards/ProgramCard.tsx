import Image from 'next/image';

export interface Program {
  bannerImage: string;
  title: string;
  category: string;
  description: string;
  mentors: {
    id: string;
    avatar?: string;
    name: string;
    photos: string;
  }[];
  group: string;
}

const ProgramCard = ({ program }: { program: Program }) => {
  // Function to determine category style based on category name
  const getCategoryStyle = (category: string) => {
    switch (category) {
      case "Bootcamp":
        return {
          background: "#D4E0F3",
          text: "#0077FF"
        };
      case "Group call":
        return {
          background: "#D4F3D4",
          text: "#008000"
        };
      default:
        return {
          background: "#D4E0F3",
          text: "#0077FF"
        };
    }
  };

  const categoryStyle = getCategoryStyle(program.category);

  return (
    <div className="p-[13.14px] shadow rounded-lg mb-4">
      <div className="relative mt-3 rounded-lg overflow-hidden">
        <div className="relative w-full h-20 bg-gray-700 rounded-lg">
          <Image 
            src={program.bannerImage} 
            alt={program.title} 
            width={500}
            height={500}
            className="w-full h-full object-cover rounded-lg"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-8 left-0 p-3 text-white">
            <h3 className="font-bold">{program.title}</h3>
          </div>
          <div className="absolute bottom-3 left-3">
            <span 
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{
                backgroundColor: categoryStyle.background,
                color: categoryStyle.text
              }}
            >
              <span className='relative bottom-[2px] text-2xl font-bold'>.</span> {program.category}
            </span>
          </div>
        </div>
        
        <div className="mt-3">
          <p className="text-sm text-gray-700">
            {program.description}
          </p>
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <div className="flex items-center">
            <div className="flex -space-x-2">
              {program.mentors.map((mentor) => (
                <div 
                  key={mentor.id} 
                  className="w-6 h-6 rounded-full border-2 border-white bg-gray-300 flex items-center justify-center overflow-hidden"
                >
                  <Image 
                    src={mentor.photos} 
                    alt='mentors' 
                    width={30} 
                    height={30} 
                    className="object-cover h-full w-full rounded-full" 
                  />
                </div>
              ))}
            </div>
            <span className="ml-2 text-[8.34px] text-gray-500">
              {program.group}
            </span>
          </div>
          
          <div className="flex space-x-2">
            <button className="px-3 py-1 text-[8px] text-[#6F01D0] border border-[#6F01D0] rounded hover:bg-purple-50 transition-colors">
              View Details
            </button>
            <button className="px-3 py-1 text-[8px] text-white bg-[#6F01D0] border border-[#340260] rounded hover:bg-purple-700 transition-colors">
              Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgramCard;