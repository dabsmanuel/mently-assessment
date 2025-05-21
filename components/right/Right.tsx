/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

'use client'
import { Menu, Calendar, Clock, ArrowRight, MoreVertical } from "lucide-react"
import { groupData } from "@/data/data";
import Image from "next/image";
import ApplicationsList from "./applications/ApplicationList";
import {StatusStyles} from '@/types/types'
import { useState } from "react";
import MentorsComponent from "./Mentors/MentorsComponent";
import Activities from "./activities/Activities";
import { WidgetItem } from '@/types/types';

interface RightColumnProps {
  activeWidgets: WidgetItem[];
}

export default function Right({ activeWidgets }: RightColumnProps) {
  const [isLoading, setIsLoading] = useState(false);
  const getStatusStyles = (status: string): StatusStyles => {
    if (status === 'Upcoming') {
      return {
        bgColor: 'bg-[#E0DDFF]',
        textColor: 'text-[#1C0AE1]',
        dotColor: 'bg-[#1C0AE1]'
      };
    } else if (status === 'Ongoing') {
      return {
        bgColor: 'bg-[#2AC10033]',
        textColor: 'text-[#1F8B01]',
        dotColor: 'bg-[#1F8B01]'
      };
    } else {
      // Default styling for any other status
      return {
        bgColor: 'bg-[#2AC10033]',
        textColor: 'text-[#1F8B01]',
        dotColor: 'bg-[#1F8B01]'
      };
    }
  };

  // Safety check for activeWidgets
  const isWidgetEnabled = (widgetId: string) => {
    return activeWidgets?.some(widget => widget.id === widgetId && widget.enabled);
  };

  return (
    <div className="w-full lg:max-w-[65%] space-y-6 font-[chivo]">
      {activeWidgets.find(w => w.id === 'group calls' && w.enabled) && (
        <div className="bg-white rounded-lg p-2 sm:p-4" aria-label="Group Calls">
          <div className="flex justify-between items-center flex-wrap p-2">
            <div className="flex items-center space-x-4">
              <Menu/>
              <p className="text-[#B0B0B0] font-bold">Group Calls</p>
            </div>
            <div className="flex items-center space-x-4">
              <p className="text-[#6F01D0] text-xs font-semibold">See all</p>
              <MoreVertical/>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4 py-4">
            {
              groupData.map((group) => {
                const statusStyles = getStatusStyles(group.status);
                
                return(
                  <div className="bg-[#F9F7FF] px-2 py-4 rounded-lg" key={group.id}>
                    <div className="w-full h-17">
                      <Image
                        src={group.photo}
                        alt={group.group}
                        width={500}
                        height={500}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="py-2 border-b border-gray-300">
                      <div className={`px-[19.98px] py-[2.5px] rounded-full text-[10px] font-medium w-fit flex items-center ${statusStyles.bgColor} my-4`}>
                        <div className={`h-1 w-1 rounded-full ${statusStyles.dotColor} `}></div>
                        <p className={`text-xs rounded-lg py-0.5 px-1.5 ${statusStyles.textColor}`}>{group.status}</p>
                      </div>
                      
                      <h3 className="text-[#595564]">{group.title}</h3>
                    </div>
                    <div className="py-4">
                      <div className="flex justify-between items-center">
                        <p className="flex items-center text-[8px] text-[#595564]">
                          <span className="mr-2">
                            <Calendar size={12}/>
                          </span>
                          {group.calendar}
                        </p>
                        <div className="h-3 border-r border-gray-300"></div>
                        <p className="flex items-center text-[8px] text-[#595564]">
                          <span className="mr-2">
                            <Clock size={12}/>
                          </span>
                          {group.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between px-5 pb-4">
                      <p className="flex flex-col text-[6.47px] text-[#A195C0] pb-1">
                        Study Group
                        <span className="text-[#595564] text-[8.08px] font-semibold ">
                          {group.group}
                        </span>
                      </p>
                      <p className="text-[6.47px] text-[#A195C0] -mt-4">Mentors</p>
                    </div>
                    <div className="text-xs flex items-center justify-between">
                      <button aria-label="View Participants"  className="border border-[#6F01D0] rounded-lg text-[#6F01D0] font-medium p-2">View Participants</button>
                      <button 
                        disabled={isLoading}
                        className={`flex items-center gap-1 bg-[#6F01D0] text-white rounded-lg font-medium p-2 ${isLoading ? 'opacity-70' : ''}`}
                      >
                        {isLoading ? 'Joining...' : 'Join Now'} <span><ArrowRight size={9}/></span>
                      </button>
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>
      )}
      
      <div className="w-full flex flex-col lg:flex-row justify-center gap-4">
        <div className="w-full lg:w-6/10 bg-white rounded-lg" aria-label="Application">
          {activeWidgets.find(w => w.id === 'application' && w.enabled) && (
            <ApplicationsList/>
          )}
        </div>
        <div className="w-full lg:w-4/10 space-y-4 bg-gray-100 rounded-lg">
          <div aria-label="Mentors" className="bg-white rounded-lg">
            {activeWidgets.find(w => w.id === 'mentors' && w.enabled) && (
              <MentorsComponent />
            )}
          </div>
          <div aria-label="Activities" className="bg-white rounded-lg">
            {activeWidgets.find(w => w.id === 'activities' && w.enabled) && (
              <Activities />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
