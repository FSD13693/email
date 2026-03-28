import React, { useState, useEffect } from 'react';
import {
  Search,
  Clock,
  AlertCircle,
  MessageSquare,
  Paperclip,
  Send,
  User,
  ChevronRight,
  MoreVertical,
  FileText,
  History,
  CheckCircle2,
  AlertTriangle,
  ArrowRightLeft,
  ShieldAlert,
  ExternalLink,
  Plus,
  Sparkles,
  Mail,
  Bot,
  Phone,
  MessageCircle,
  Play,
  Volume2,
  Mic
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const INTERACTIONS = [
  { 
    id: 'email-1', 
    date: 'Feb 11', 
    type: 'email', 
    icon: Mail, 
    title: 'Email',
    preview: 'Hi, My name is Satya and I had bought your product one week ago. But it stopped working...',
    sla: 152,
    sentiment: 'Frustrated',
    sentimentDesc: 'Tone escalating',
    awaiting: '7 days',
    awaitingDesc: 'Last: AI · Feb 11',
    channelDesc: '2 msgs · 1 attach.',
    aiSummary: 'Satya purchased a product ~7 days ago. It stopped working. AI replied on Feb 11 with return requirements. Customer confirmed readiness but received no pickup update — now expressing frustration. No human agent has responded yet. Return pickup is still unscheduled.',
    nextActions: ['Reply with pickup update', 'Schedule pickup', 'Assign to logistics']
  },
  { 
    id: 'voice-1', 
    date: 'Feb 15', 
    type: 'voice', 
    icon: Phone, 
    title: 'Voice Call',
    preview: 'Customer called to follow up on the return request. Agent Rahul apologized and promised to escalate...',
    sla: 120,
    sentiment: 'Neutral',
    sentimentDesc: 'Seeking update',
    awaiting: '3 days',
    awaitingDesc: 'Last: Agent · Feb 15',
    channelDesc: '4m 23s call',
    aiSummary: 'Customer called to follow up on the email sent on Feb 11. Agent Rahul apologized for the delay and promised to escalate the ticket to the logistics partner for pickup scheduling.',
    nextActions: ['Check logistics status', 'Send SMS update']
  },
  { 
    id: 'whatsapp-1', 
    date: 'Feb 18', 
    type: 'whatsapp', 
    icon: MessageCircle, 
    title: 'WhatsApp',
    preview: 'I\'m still waiting for the pickup. Can someone please update me? It\'s been a week.',
    sla: 45,
    sentiment: 'Impatient',
    sentimentDesc: 'Multiple follow-ups',
    awaiting: '2 hours',
    awaitingDesc: 'Last: Customer · Today',
    channelDesc: '2 msgs',
    aiSummary: 'Customer reached out via WhatsApp stating they have been waiting for a week for the pickup. Agent Rahul responded apologizing and is currently checking the status with the logistics team.',
    nextActions: ['Update on WhatsApp', 'Call customer']
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('conversations');
  const [activeInteraction, setActiveInteraction] = useState('email-1');
  const [replyText, setReplyText] = useState('');
  const [showDraft, setShowDraft] = useState(true);
  const [internalNote, setInternalNote] = useState(false);
  
  const activeIntData = INTERACTIONS.find(i => i.id === activeInteraction) || INTERACTIONS[0];
  const [slaMinutes, setSlaMinutes] = useState(activeIntData.sla);

  useEffect(() => {
    setSlaMinutes(activeIntData.sla);
  }, [activeInteraction]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlaMinutes((prev) => Math.max(0, prev - 1));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const formatSla = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m}m`;
  };

  const useDraft = () => {
    setReplyText(
      "Hi Satya, sincere apologies for the delay and inconvenience caused. I've reviewed your case — your pickup has been scheduled for [DATE]. Our logistics agent [NAME] will contact you at 1234567890 before arrival. Thank you for your patience."
    );
    setShowDraft(false);
  };

  return (
    <div className="flex flex-col h-screen bg-white text-slate-800 font-sans overflow-hidden">
      {/* TOP NAV */}
      <header className="h-12 bg-slate-50 border-b border-slate-200 flex items-center px-4 gap-4 shrink-0 z-10">
        <div className="flex items-center gap-2 font-bold text-slate-900 text-[15px] tracking-tight">
          <div className="w-2 h-2 rounded-full bg-blue-600"></div>
          NexusDesk
        </div>
        <div className="w-px h-5 bg-slate-300"></div>
        <div className="text-xs text-slate-500 font-mono flex items-center gap-2">
          Tickets <span className="text-slate-400">/</span> Assigned to me{' '}
          <span className="text-slate-400">/</span>{' '}
          <span className="text-slate-700 font-medium">TCK-B2GT45U</span>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="text-[11px] text-slate-500 font-mono">
            Agent: Rahul M.
          </div>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
            RM
          </div>
        </div>
      </header>

      {/* SHELL */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT PANEL (20%) */}
        <aside className="w-[20%] bg-slate-50 border-r border-slate-200 flex flex-col overflow-hidden">
          <div className="p-3 border-b border-slate-200 shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                Assigned to me
              </span>
              <span className="font-mono text-[10px] bg-white text-slate-600 border border-slate-200 rounded px-1.5 py-0.5 shadow-sm">
                4
              </span>
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search tickets..."
                className="w-full bg-white border border-slate-200 rounded-md py-1.5 pl-8 pr-3 text-xs text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-sm placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-1.5 space-y-0.5">
            {/* Ticket Item (Active) */}
            <div className="p-2.5 rounded-md bg-white border border-slate-200 shadow-sm relative cursor-pointer group">
              <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-blue-600 rounded-r-sm"></div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[11px] font-semibold text-blue-700">
                  TCK-B2GT45U
                </span>
                <span className="text-[9px] font-bold font-mono tracking-wider px-1.5 py-0.5 rounded bg-red-100 text-red-700 border border-red-200">
                  ESC
                </span>
              </div>
              <div className="text-[11px] text-slate-600 mb-1.5 truncate font-medium">
                Return request · Email
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                <span className="text-red-600 font-medium">
                  {formatSla(slaMinutes)} left
                </span>
              </div>
            </div>

            {/* Ticket Item */}
            <div className="p-2.5 rounded-md border border-transparent hover:bg-slate-100 hover:border-slate-200 cursor-pointer transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[11px] font-semibold text-slate-700">
                  TCK-B7DQ40T
                </span>
                <span className="text-[9px] font-bold font-mono tracking-wider px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 border border-amber-200">
                  MED
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mb-1.5 truncate">
                Return request · Email
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                <span className="text-amber-600 font-medium">1h 17m left</span>
              </div>
            </div>

            {/* Ticket Item */}
            <div className="p-2.5 rounded-md border border-transparent hover:bg-slate-100 hover:border-slate-200 cursor-pointer transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[11px] font-semibold text-slate-700">
                  TCK-8MCD420
                </span>
                <span className="text-[9px] font-bold font-mono tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                  LOW
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mb-1.5 truncate">
                Return request · Chat
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <span className="text-slate-500">2h 55m left</span>
              </div>
            </div>
          </div>
        </aside>

        {/* MIDDLE COLUMN (30%) - TABS */}
        <aside className="w-[30%] bg-slate-50 border-r border-slate-200 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-slate-200 shrink-0 bg-white overflow-x-auto [&::-webkit-scrollbar]:hidden">
            {[
              { id: 'conversations', label: 'Conversation' },
              { id: 'ticket_info', label: 'Ticket Info' },
              { id: 'customer', label: 'Customer' },
              { id: 'activity', label: 'Activity' },
              { id: 'subtickets', label: 'Sub-tickets' },
              { id: 'assignment', label: 'Assignment' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex-1 py-2.5 text-[11px] font-semibold text-center border-b-2 transition-all whitespace-nowrap px-1',
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3">
            {/* TICKET INFO TAB (NEW) */}
            {activeTab === 'ticket_info' && (
              <div className="bg-white border border-slate-200 rounded-md p-3 shadow-sm flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Phone Number <span className="text-red-500">*</span></label>
                    <input type="text" className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-blue-500" placeholder="Enter phone number" defaultValue="1234567890" />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Name</label>
                    <input type="text" className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-blue-500" placeholder="Enter full name" defaultValue="Satya Narayan Panda" />
                  </div>
                </div>
                
                <div>
                  <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Address</label>
                  <textarea className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs resize-none focus:outline-none focus:border-blue-500" rows={2} placeholder="Enter address"></textarea>
                </div>
                
                <div>
                  <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Email <span className="text-red-500">*</span></label>
                  <input type="email" className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-blue-500" placeholder="Enter email" defaultValue="satyanarayanpanda1@fivesdigital.com" />
                </div>

                <div className="h-px bg-slate-100 my-1"></div>
                <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Additional Information</div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Status <span className="text-red-500">*</span></label>
                    <select className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs bg-white focus:outline-none focus:border-blue-500">
                      <option>OPEN</option>
                      <option>IN PROGRESS</option>
                      <option>RESOLVED</option>
                      <option>CLOSED</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Priority <span className="text-red-500">*</span></label>
                    <select className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs bg-white focus:outline-none focus:border-blue-500" defaultValue="Medium">
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                      <option>Urgent</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Source <span className="text-red-500">*</span></label>
                    <select className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs bg-white focus:outline-none focus:border-blue-500">
                      <option>Email</option>
                      <option>TollFree</option>
                      <option>Chat</option>
                      <option>Web</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Tags</label>
                    <select className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs bg-white text-slate-500 focus:outline-none focus:border-blue-500">
                      <option>Select tags</option>
                      <option>Return</option>
                      <option>Defective</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Disposition <span className="text-red-500">*</span></label>
                    <select className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs bg-white text-slate-500 focus:outline-none focus:border-blue-500">
                      <option>Select disposition</option>
                      <option>Awaiting Customer</option>
                      <option>Awaiting Logistics</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Assignment</label>
                    <select className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs bg-white focus:outline-none focus:border-blue-500">
                      <option>Rahul M.</option>
                      <option>Unassigned</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-slate-600 mb-1 block">Call Remark</label>
                  <textarea className="w-full border border-slate-200 rounded px-2 py-1.5 text-xs resize-none focus:outline-none focus:border-blue-500" rows={2} placeholder="Enter call remarks or additional notes"></textarea>
                </div>

                <div className="flex justify-end gap-2 mt-2 pt-2 border-t border-slate-100">
                  <button className="px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-md text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                  <button className="px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-sm">Save</button>
                </div>
              </div>
            )}

            {/* CONVERSATIONS TAB (NEW) */}
            {activeTab === 'conversations' && (
              <div className="flex flex-col gap-2">
                {INTERACTIONS.map((int) => (
                  <div
                    key={int.id}
                    onClick={() => setActiveInteraction(int.id)}
                    className={cn(
                      "p-3 rounded-md border cursor-pointer transition-all shadow-sm",
                      activeInteraction === int.id 
                        ? "bg-blue-50 border-blue-200" 
                        : "bg-white border-slate-200 hover:border-blue-300"
                    )}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                        <int.icon className="w-3.5 h-3.5 text-slate-500" />
                        {int.title}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">{int.date}</div>
                    </div>
                    <div className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                      {int.preview}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* CUSTOMER TAB */}
            {activeTab === 'customer' && (
              <>
                <div className="bg-red-50 border border-red-200 rounded-md p-2.5 shadow-sm">
                  <div className="text-[11px] font-bold text-red-700 mb-1 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> SLA breach risk
                  </div>
                  <div className="text-[11px] text-red-600/90 leading-relaxed font-medium">
                    {formatSla(slaMinutes)} remaining. No human reply sent.
                    Respond now to avoid breach.
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-md p-3 shadow-sm">
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center font-bold text-white text-sm shadow-sm shrink-0">
                      SN
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold text-slate-900 truncate">
                        Satya Narayan Panda
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        satyanarayanpanda1@fivesdigital.com
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {[
                      { k: 'Phone', v: '1234567890' },
                      { k: 'Open tickets', v: '1 (this)', warn: true },
                      { k: 'Past tickets', v: '3 resolved' },
                      { k: 'Customer since', v: 'Jan 2024' },
                      { k: 'CSAT avg', v: '4.1 / 5', good: true },
                      { k: 'Tier', v: 'Standard' },
                    ].map((row, i) => (
                      <div
                        key={i}
                        className="flex justify-between text-[11px] py-1 border-b border-slate-100 last:border-0"
                      >
                        <span className="text-slate-500 font-medium">{row.k}</span>
                        <span
                          className={cn(
                            'font-mono font-semibold',
                            row.warn
                              ? 'text-amber-600'
                              : row.good
                              ? 'text-emerald-600'
                              : 'text-slate-800'
                          )}
                        >
                          {row.v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* ACTIVITY TAB */}
            {activeTab === 'activity' && (
              <>
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider font-semibold mb-1">
                  Timeline
                </div>
                <div className="flex flex-col">
                  {[
                    {
                      dot: 'bg-slate-200 border-slate-300',
                      title: 'Ticket created via Email',
                      time: 'Feb 11 · 3:56 PM',
                    },
                    {
                      dot: 'bg-emerald-100 border-emerald-300',
                      title: 'AI agent auto-replied with return requirements',
                      time: 'Feb 11 · 4:02 PM',
                      action: 'View message',
                    },
                    {
                      dot: 'bg-red-100 border-red-300',
                      title: 'Escalated to human agent — high criticality detected',
                      time: 'Feb 11 · 4:05 PM',
                    },
                    {
                      dot: 'bg-amber-100 border-amber-300',
                      title: 'Customer follow-up — no pickup update received',
                      time: 'Feb 18 · 1:35 PM',
                      action: 'View message',
                    },
                    {
                      dot: 'bg-blue-100 border-blue-300',
                      title: 'Awaiting agent response',
                      time: 'Now',
                      active: true,
                    },
                  ].map((item, i, arr) => (
                    <div key={i} className="flex gap-2.5 relative pb-3">
                      <div className="flex flex-col items-center shrink-0">
                        <div
                          className={cn(
                            'w-3 h-3 rounded-full border mt-0.5 z-10',
                            item.dot
                          )}
                        ></div>
                        {i !== arr.length - 1 && (
                          <div className="w-px flex-1 bg-slate-200 mt-1 min-h-[12px]"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-1">
                        <div
                          className={cn(
                            'text-[11px] font-semibold leading-snug',
                            item.active ? 'text-blue-700' : 'text-slate-800'
                          )}
                        >
                          {item.title}
                        </div>
                        <div className="font-mono text-[10px] text-slate-500 mt-0.5">
                          {item.time}
                        </div>
                        {item.action && (
                          <button className="text-[10px] px-2 py-0.5 rounded border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors mt-1.5 shadow-sm font-medium">
                            {item.action}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* SUB-TICKETS TAB */}
            {activeTab === 'subtickets' && (
              <>
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider font-semibold mb-1">
                  Sub-tickets
                </div>
                <div className="bg-white border border-slate-200 rounded-md p-2.5 cursor-pointer hover:border-slate-300 transition-colors shadow-sm">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[10px] font-bold text-blue-700">
                      SUB-001
                    </span>
                    <span className="text-[9px] font-bold font-mono tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 uppercase">
                      Open
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 font-medium">
                    Logistics — pickup scheduling required
                  </div>
                </div>
                <button className="w-full py-2 rounded-md border border-dashed border-slate-300 bg-transparent text-slate-500 text-[11px] font-semibold hover:border-blue-400 hover:text-blue-600 transition-colors flex items-center justify-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Create sub-ticket
                </button>
              </>
            )}

            {/* ASSIGNMENT HISTORY TAB (NEW) */}
            {activeTab === 'assignment' && (
              <>
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider font-semibold mb-1">
                  Assignment History
                </div>
                <div className="flex flex-col">
                  {[
                    {
                      icon: <Bot className="w-3 h-3 text-emerald-600" />,
                      bg: 'bg-emerald-100 border-emerald-200',
                      title: 'Assigned to AI Triage',
                      time: 'Feb 11 · 3:56 PM',
                      desc: 'System auto-assignment based on email channel.'
                    },
                    {
                      icon: <ShieldAlert className="w-3 h-3 text-red-600" />,
                      bg: 'bg-red-100 border-red-200',
                      title: 'Assigned to L2 Escalation Queue',
                      time: 'Feb 11 · 4:05 PM',
                      desc: 'Escalated by AI due to high criticality.'
                    },
                    {
                      icon: <User className="w-3 h-3 text-blue-600" />,
                      bg: 'bg-blue-100 border-blue-200',
                      title: 'Assigned to Rahul M.',
                      time: 'Feb 18 · 1:40 PM',
                      desc: 'Manually claimed from queue.',
                      active: true
                    },
                  ].map((item, i, arr) => (
                    <div key={i} className="flex gap-2.5 relative pb-3">
                      <div className="flex flex-col items-center shrink-0">
                        <div
                          className={cn(
                            'w-5 h-5 rounded-full border flex items-center justify-center z-10',
                            item.bg
                          )}
                        >
                          {item.icon}
                        </div>
                        {i !== arr.length - 1 && (
                          <div className="w-px flex-1 bg-slate-200 mt-1 min-h-[16px]"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-1 pt-0.5">
                        <div
                          className={cn(
                            'text-[11px] font-semibold leading-snug',
                            item.active ? 'text-blue-700' : 'text-slate-800'
                          )}
                        >
                          {item.title}
                        </div>
                        <div className="font-mono text-[10px] text-slate-500 mt-0.5">
                          {item.time}
                        </div>
                        <div className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </aside>
        {/* RIGHT PANEL (50%) - THREAD */}
        <main className="w-[50%] bg-white flex flex-col overflow-hidden">
          {/* INTELLIGENCE PANEL */}
          <div className="bg-slate-50 border-b border-slate-200 p-4 shrink-0">
            <div className="flex items-start justify-between mb-3 gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h1 className="font-mono text-lg font-semibold text-slate-900">
                    TCK-B2GT45U
                  </h1>
                  <span className="text-[10px] font-bold font-mono tracking-wider px-1.5 py-0.5 rounded bg-red-100 text-red-700 border border-red-200 uppercase">
                    Escalated
                  </span>
                  <span className="text-[10px] font-bold font-mono tracking-wider px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 border border-amber-200 uppercase">
                    Medium
                  </span>
                  {/* NEW CTA: Ticket Details */}
                  <button className="ml-2 flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:text-blue-700 hover:underline transition-all">
                    Ticket details <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
                <div className="text-xs text-slate-600 font-medium">
                  Subject: Requesting a return on product
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button className="text-xs font-medium px-3 py-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                  Transfer
                </button>
                <button className="text-xs font-medium px-3 py-1.5 rounded-md border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-all shadow-sm">
                  Escalate
                </button>
                <button className="text-xs font-medium px-3 py-1.5 rounded-md border border-transparent bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-sm">
                  Close ticket
                </button>
              </div>
            </div>

            {/* Signals Grid */}
            <div className="grid grid-cols-4 gap-2 mb-3">
              <div className="bg-white border border-slate-200 rounded-md p-2 shadow-sm">
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider mb-1 font-semibold">
                  SLA remaining
                </div>
                <div className={cn("text-sm font-bold mb-0.5", slaMinutes < 60 ? "text-red-600" : "text-amber-600")}>
                  {formatSla(slaMinutes)}
                </div>
                <div className="text-[10px] text-slate-500">
                  Breach risk: {slaMinutes < 60 ? 'high' : 'medium'}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-md p-2 shadow-sm">
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider mb-1 font-semibold">
                  Customer sentiment
                </div>
                <div className={cn("text-sm font-bold mb-0.5", activeIntData.sentiment === 'Frustrated' || activeIntData.sentiment === 'Impatient' ? 'text-red-600' : 'text-amber-600')}>
                  {activeIntData.sentiment}
                </div>
                <div className="text-[10px] text-slate-500">
                  {activeIntData.sentimentDesc}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-md p-2 shadow-sm">
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider mb-1 font-semibold">
                  Awaiting reply
                </div>
                <div className="text-sm font-bold text-amber-600 mb-0.5">
                  {activeIntData.awaiting}
                </div>
                <div className="text-[10px] text-slate-500">
                  {activeIntData.awaitingDesc}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-md p-2 shadow-sm">
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider mb-1 font-semibold">
                  Channel
                </div>
                <div className="text-sm font-bold text-blue-600 mb-0.5">
                  {activeIntData.title}
                </div>
                <div className="text-[10px] text-slate-500">
                  {activeIntData.channelDesc}
                </div>
              </div>
            </div>

            {/* AI Insight */}
            <div className="bg-blue-50 border border-blue-100 rounded-md p-2.5 mb-3 flex gap-2.5 items-start shadow-sm">
              <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <div className="text-xs text-slate-700 leading-relaxed">
                <b className="font-semibold text-slate-900">AI summary:</b>{' '}
                {activeIntData.aiSummary}
              </div>
            </div>

            {/* Next best actions */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                Next action:
              </span>
              {activeIntData.nextActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={idx === 0 ? useDraft : undefined}
                  className={cn(
                    "text-[11px] px-2.5 py-1 rounded-full border font-medium transition-colors shadow-sm",
                    idx === 0 
                      ? "border-transparent bg-blue-600 text-white hover:bg-blue-700" 
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                  )}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          {/* THREAD */}
          {activeInteraction === 'email-1' && (
            <>
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-5 bg-white">
            <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400 font-medium">
              <div className="flex-1 h-px bg-slate-100"></div>
              February 11, 2025
              <div className="flex-1 h-px bg-slate-100"></div>
            </div>

            {/* Customer msg 1 */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="font-semibold text-slate-900">
                  Satya Narayan Panda
                </span>
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 uppercase tracking-wider font-bold">
                  Email
                </span>
                <span className="text-slate-400 font-mono text-[10px] ml-auto">
                  3:56 PM
                </span>
              </div>
              <div className="rounded-xl rounded-tl-sm p-3 text-[13px] leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 border-l-4 border-l-blue-500 shadow-sm">
                Hi,<br />
                <br />
                My name is Satya and I had bought your product one week ago. But
                it stopped working and when I tried to fix it, it broke. I tried
                calling customer support but to no avail as I didn't get any
                response. So I am reaching out to you via email. I want to
                return this item so please do the needful.<br />
                <br />
                Thanks and regards,<br />
                Satya NP · 1234567890
              </div>
              <div className="flex items-center gap-2 flex-wrap mt-1">
                <button className="inline-flex items-center gap-1.5 text-[11px] px-2 py-1 rounded bg-white border border-slate-200 text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors shadow-sm">
                  <Paperclip className="w-3 h-3" />
                  issue.jpg · 240 KB
                </button>
                <span className="text-[11px] text-slate-500 italic">
                  AI extracted: defective product · return request · 1
                  attachment
                </span>
              </div>
            </div>

            {/* AI response */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="font-semibold text-emerald-700">
                  AI Email Agent
                </span>
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-100 uppercase tracking-wider font-bold">
                  Auto-reply
                </span>
                <span className="text-slate-400 font-mono text-[10px] ml-auto">
                  4:02 PM
                </span>
              </div>
              <div className="rounded-xl rounded-tl-sm p-3 text-[13px] leading-relaxed text-slate-800 bg-emerald-50/50 border border-emerald-100 border-l-4 border-l-emerald-500 shadow-sm">
                Hi Satya,<br />
                <br />
                Thank you for reaching out to us. We're very sorry to hear that
                you faced this issue with one of our products. Please make sure
                the item being returned adheres to the following requirements:
                <br />
                <br />
                • Requirement 1: Original packaging must be intact<br />
                • Requirement 2: Product must include all accessories<br />
                • Requirement 3: Proof of purchase required<br />
                <br />
                You can also find more information on our returns page:{' '}
                <span className="text-blue-600 underline cursor-pointer">
                  www.linktoreturninformationpage.com
                </span>
                <br />
                <br />
                Thanks and regards,<br />
                Customer Service · 0987654321
              </div>
              <div className="flex items-center gap-2 flex-wrap mt-1">
                <span className="text-[11px] text-slate-500 italic">
                  AI action: Sent return requirements · Shared returns link · No
                  pickup scheduled
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400 font-medium">
              <div className="flex-1 h-px bg-slate-100"></div>
              February 18, 2025 · 7 days later
              <div className="flex-1 h-px bg-slate-100"></div>
            </div>

            {/* Customer follow-up (frustrated) */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="font-semibold text-slate-900">
                  Satya Narayan Panda
                </span>
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 uppercase tracking-wider font-bold">
                  Email
                </span>
                <span className="text-slate-400 font-mono text-[10px] ml-auto">
                  1:35 PM
                </span>
              </div>
              <div className="rounded-xl rounded-tl-sm p-3 text-[13px] leading-relaxed text-slate-900 bg-red-50/50 border border-red-100 border-l-4 border-l-red-500 shadow-sm">
                Hi,<br />
                <br />
                I have kept everything ready according to the requirements
                mentioned in your response but I have not received any updates
                on the time of pickup or information regarding the person who is
                assigned for the same. I'm tired of waiting with no progress in
                the process. This is extremely poor service.<br />
                <br />
                Satya NP
              </div>
              <div className="flex items-center gap-2 flex-wrap mt-1">
                <span className="text-[11px] text-red-600 italic font-medium flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> Sentiment: frustrated ·
                  No pickup update sent · Awaiting first human response
                </span>
              </div>
            </div>
            <div className="h-2"></div>
          </div>

          {/* REPLY BOX */}
          <div className="shrink-0 border-t border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <div className="text-[11px] text-slate-600 flex items-center gap-1.5">
                Replying to <b className="text-slate-900 font-semibold">Satya Narayan Panda</b> via Email
              </div>
              <div className="flex gap-1.5">
                <button className="text-[11px] px-2.5 py-1 rounded border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-colors shadow-sm font-medium">
                  Templates
                </button>
                <button className="text-[11px] px-2.5 py-1 rounded border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-colors shadow-sm font-medium">
                  Translate
                </button>
                <button
                  onClick={() => setInternalNote(!internalNote)}
                  className={cn(
                    "text-[11px] px-2.5 py-1 rounded border transition-colors shadow-sm font-medium",
                    internalNote 
                      ? "border-amber-300 bg-amber-50 text-amber-700" 
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  )}
                >
                  Internal note
                </button>
              </div>
            </div>

            {showDraft && !internalNote && (
              <div className="bg-blue-50/50 border border-blue-200 rounded-md p-2.5 mb-2.5 text-xs text-slate-800 leading-relaxed shadow-sm">
                <span className="font-mono text-[9px] text-blue-700 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> AI suggested draft
                </span>
                Hi Satya, sincere apologies for the delay and inconvenience
                caused. I've reviewed your case — your pickup has been scheduled
                for <b className="font-semibold">[DATE]</b>. Our logistics agent{' '}
                <b className="font-semibold">[NAME]</b> will contact you at
                1234567890 before arrival. Thank you for your patience.
                <div className="flex gap-1.5 mt-2">
                  <button
                    onClick={useDraft}
                    className="text-[11px] px-2.5 py-1 rounded bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors shadow-sm"
                  >
                    Use this draft
                  </button>
                  <button
                    onClick={() => setShowDraft(false)}
                    className="text-[11px] px-2.5 py-1 rounded bg-white text-slate-600 border border-slate-200 font-medium hover:bg-slate-50 transition-colors shadow-sm"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={internalNote ? "Write an internal note (not visible to customer)..." : "Type your reply..."}
              className={cn(
                "w-full border rounded-md p-2.5 text-[13px] text-slate-800 resize-none outline-none min-h-[80px] transition-colors shadow-sm leading-relaxed",
                internalNote 
                  ? "bg-amber-50/30 border-amber-200 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 placeholder:text-amber-700/50" 
                  : "bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder:text-slate-400"
              )}
              rows={3}
            />

            <div className="flex items-center justify-between mt-2.5">
              <div className="flex gap-1.5">
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700 transition-colors shadow-sm">
                  <Paperclip className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700 transition-colors shadow-sm">
                  <User className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-xs font-medium px-3 py-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                  Save draft
                </button>
                <button className={cn(
                  "text-xs font-medium px-4 py-1.5 rounded-md border border-transparent text-white transition-all shadow-sm flex items-center gap-1.5",
                  internalNote ? "bg-amber-600 hover:bg-amber-700" : "bg-blue-600 hover:bg-blue-700"
                )}>
                  {internalNote ? 'Add Note' : 'Send reply'} <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
          </>
          )}

          {activeInteraction === 'voice-1' && (
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-white">
              <div className="flex justify-center">
                <span className="text-[10px] bg-slate-100 px-2 py-1 rounded-md text-slate-500 shadow-sm font-mono">February 15, 2025</span>
              </div>
              
              {/* Audio Player Mockup */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center gap-4 shadow-sm mt-2">
                <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 hover:bg-blue-700 transition-colors">
                  <Play className="w-5 h-5 ml-1" />
                </button>
                <div className="flex-1 flex flex-col gap-1.5">
                   <div className="flex justify-between text-[10px] font-mono text-slate-500">
                     <span>0:00</span>
                     <span>4:23</span>
                   </div>
                   <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                     <div className="h-full bg-blue-600 w-1/3"></div>
                   </div>
                </div>
                <Volume2 className="w-4 h-4 text-slate-400 shrink-0" />
              </div>

              {/* Transcript */}
              <div className="flex flex-col gap-4 mt-4">
                 <div className="text-xs font-semibold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
                   <Mic className="w-4 h-4 text-slate-400" /> Call Transcript
                 </div>
                 
                 <div className="flex gap-3">
                   <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-sm">RM</div>
                   <div className="text-[13px] text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl rounded-tl-sm border border-slate-100">
                     <span className="font-semibold text-slate-900 block mb-1 text-xs">Rahul M. <span className="text-slate-400 font-normal ml-1">10:02 AM</span></span>
                     Hello, thank you for calling NexusDesk support. My name is Rahul. How can I help you today?
                   </div>
                 </div>
                 
                 <div className="flex gap-3">
                   <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px] font-bold shrink-0 shadow-sm">SN</div>
                   <div className="text-[13px] text-slate-700 leading-relaxed bg-white p-3 rounded-xl rounded-tl-sm border border-slate-200 shadow-sm">
                     <span className="font-semibold text-slate-900 block mb-1 text-xs">Satya N. <span className="text-slate-400 font-normal ml-1">10:02 AM</span></span>
                     Hi Rahul, I'm calling about my return request. I sent an email a few days ago and haven't gotten a pickup schedule yet.
                   </div>
                 </div>

                 <div className="flex gap-3">
                   <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-sm">RM</div>
                   <div className="text-[13px] text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl rounded-tl-sm border border-slate-100">
                     <span className="font-semibold text-slate-900 block mb-1 text-xs">Rahul M. <span className="text-slate-400 font-normal ml-1">10:03 AM</span></span>
                     I apologize for the delay, Satya. Let me pull up your ticket. I see the request here. It looks like it's pending assignment to our logistics partner. I will escalate this right away.
                   </div>
                 </div>
              </div>
            </div>
          )}

          {activeInteraction === 'whatsapp-1' && (
            <div className="flex-1 overflow-hidden flex flex-col bg-[#efeae2]">
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
                <div className="flex justify-center mb-2">
                  <span className="text-[10px] bg-white/80 px-2.5 py-1 rounded-md text-slate-500 shadow-sm font-medium">February 18, 2025</span>
                </div>
                
                {/* Customer msg */}
                <div className="flex justify-start">
                  <div className="bg-white p-2.5 rounded-lg rounded-tl-none max-w-[80%] shadow-sm relative">
                    <div className="text-[13px] text-slate-800 leading-relaxed">I'm still waiting for the pickup. Can someone please update me? It's been a week.</div>
                    <div className="text-[9px] text-slate-400 text-right mt-1">10:42 AM</div>
                  </div>
                </div>
                
                {/* Agent msg */}
                <div className="flex justify-end">
                  <div className="bg-[#dcf8c6] p-2.5 rounded-lg rounded-tr-none max-w-[80%] shadow-sm relative">
                    <div className="text-[13px] text-slate-800 leading-relaxed">Hi Satya, I apologize for the delay. Let me check the status with our logistics team right away.</div>
                    <div className="text-[9px] text-slate-500 text-right mt-1 flex items-center justify-end gap-1">
                      10:45 AM <CheckCircle2 className="w-3 h-3 text-blue-500" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* WA Reply Box */}
              <div className="shrink-0 bg-[#f0f2f5] p-3 flex items-center gap-2">
                 <button className="p-2 text-slate-500 hover:text-slate-700 transition-colors"><Paperclip className="w-5 h-5" /></button>
                 <input type="text" placeholder="Type a message" className="flex-1 bg-white border-none rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-sm" />
                 <button className="p-2.5 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 shadow-sm transition-colors"><Send className="w-4 h-4 ml-0.5" /></button>
              </div>
            </div>
          )}

        </main>

              </div>
    </div>
  );
}
