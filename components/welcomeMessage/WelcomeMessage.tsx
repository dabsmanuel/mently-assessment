export default function WelcomeMessage() {
  return (
    <div className="flex flex-wrap justify-between items-center p-4 bg-[#6F01D0] rounded-sm text-white">
      <div className=''>
        <h1 className="text-[26.21px] font-semibold">Welcome aboard, Blessing<span className='text-4xl'>👋</span></h1>
      </div>
      <div>
        <p className="text-[#BDBDBD] font-semibold text-[20px]">We&apos;re thrilled to have you join Techrity Team!</p>
      </div>
      <button className="mt-3 sm:mt-0 px-6 py-[10px] bg-white text-[#1F0954] font-bold rounded-lg ">
        Update Profile
      </button>
    </div>
  );
}