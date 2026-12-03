'use client';
// import Ribbon from '../../components/Ribbon';

export default function Timeline() {

    const events = [
        {
            year: "2007",
            title: "A Local Gardening Service Begins",
            description: "Francisco Gardeners begins serving San Francisco homes with hands-on lawn care and garden maintenance.",
        },
        {
            year: "2010",
            title: "Building Neighborhood Roots",
            description: "Word-of-mouth referrals help the team care for more residential gardens across San Francisco.",
        },
        {
            year: "2012",
            title: "Growing Across the Neighborhoods",
            description: "The team expands its work to more San Francisco neighborhoods and a wider range of outdoor spaces.",
        },
        {
            year: "2015",
            title: "More Ways to Care for Gardens",
            description: "Services grow to include broader planting, pruning, and ongoing landscape maintenance.",
        },
        {
            year: "2018",
            title: "Expanding Landscaping Services",
            description: "The service offering grows to include landscape improvements and tailored care for residential properties.",
        },
        {
            year: "2020",
            title: "Adapting to Changing Garden Needs",
            description: "The team continues supporting clients with practical garden care and outdoor maintenance through changing seasons.",
        },
        {
            year: "2021",
            title: "A Focus on Water-Wise Gardens",
            description: "Water-conscious planting and irrigation become an important part of helping Bay Area gardens thrive.",
        },
        {
            year: "2022",
            title: "Growing Sustainable Practices",
            description: "Sustainable approaches to plant selection, soil care, and garden maintenance guide more projects.",
        },
        {
            year: "2024",
            title: "Sustainable Design & Smart Irrigation",
            description: "Landscape design and water-conscious irrigation solutions come together for the Bay Area's varied microclimates.",
        },
        {
            year: "2026",
            title: "Continuing the Journey",
            description: "Francisco Gardeners continues helping San Francisco homes and businesses create greener, well-cared-for outdoor spaces.",
        },
    ];

    return (
        <div>
            {/* Header */}
            {/* <Ribbon name="Timeline" showfont={false}/> */}

            {/* Timeline Container */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 relative py-8">

                {/* Vertical Center Line */}
                <div className="absolute left-1/2 top-18 bottom-18 transform -translate-x-1/2 w-1 bg-[#10B981] rounded-full"></div>

                <div className="space-y-16 mt-12">
                    {events.map((event, index) => {
                        const isLeft = index % 2 === 0;  // alternate
                        
                        return (
                            <div key={index} className="relative flex items-center">

                                {/* Timeline dot */}
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-[#0D402B] border-4 border-white rounded-full shadow-md z-10"></div>

                                {/* Card */}
                                <div className={`w-full md:w-1/2 px-6 md:px-0 
                                    ${isLeft ? "md:pr-12 md:mr-auto" : "md:pl-12 md:ml-auto"}`}
                                >
                                    <div className="rounded-2xl shadow-sm p-6 border border-emerald-100 bg-emerald-50/30 hover:shadow-md transition-all">
                                        <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                                            {event.year}
                                        </span>
                                        <h3 className="text-xl font-bold mt-1 text-[#0D402B]">
                                            {event.title}
                                        </h3>
                                        <p className="mt-2 text-gray-700 leading-relaxed text-sm md:text-base">
                                            {event.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="h-12"></div>
        </div>
    );
}