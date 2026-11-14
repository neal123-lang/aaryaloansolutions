// "use client";

// import { useMemo, useState } from "react";
// import {
//   Activity,
//   ArrowDownRight,
//   ArrowRight,
//   ArrowUpRight,
//   BadgeCheck,
//   BriefcaseBusiness,
//   CalendarDays,
//   Check,
//   CheckCircle2,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   Clock3,
//   Copy,
//   Crown,
//   Download,
//   Ellipsis,
//   Eye,
//   Filter,
//   LayoutGrid,
//   List,
//   LockKeyhole,
//   Mail,
//   MoreHorizontal,
//   Phone,
//   Plus,
//   Search,
//   Settings2,
//   Shield,
//   ShieldCheck,
//   SlidersHorizontal,
//   Sparkles,
//   TrendingUp,
//   UserCheck,
//   UserCog,
//   UserPlus,
//   Users,
//   UserX,
//   Wallet,
//   X,
// } from "lucide-react";

// type Role = "Super Admin" | "Admin" | "Manager" | "Sales Executive" | "Support";
// type Status = "Active" | "Invited" | "Inactive";
// type Department = "Management" | "Sales" | "Operations" | "Customer Support";

// type Member = {
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
//   role: Role;
//   department: Department;
//   status: Status;
//   initials: string;
//   color: string;
//   leads: number;
//   converted: number;
//   revenue: number;
//   lastActive: string;
//   joined: string;
// };

// const initialMembers: Member[] = [
//   {
//     id: 1,
//     name: "Aarav Sharma",
//     email: "aarav@example.com",
//     phone: "+91 90000 00001",
//     role: "Super Admin",
//     department: "Management",
//     status: "Active",
//     initials: "AS",
//     color: "from-blue-600 to-indigo-700",
//     leads: 142,
//     converted: 47,
//     revenue: 2850000,
//     lastActive: "Online now",
//     joined: "12 Jan 2026",
//   },
//   {
//     id: 2,
//     name: "Priya Mehta",
//     email: "priya@example.com",
//     phone: "+91 90000 00002",
//     role: "Manager",
//     department: "Sales",
//     status: "Active",
//     initials: "PM",
//     color: "from-fuchsia-500 to-purple-600",
//     leads: 186,
//     converted: 62,
//     revenue: 3720000,
//     lastActive: "Online now",
//     joined: "18 Feb 2026",
//   },
//   {
//     id: 3,
//     name: "Rohit Verma",
//     email: "rohit@example.com",
//     phone: "+91 90000 00003",
//     role: "Sales Executive",
//     department: "Sales",
//     status: "Active",
//     initials: "RV",
//     color: "from-cyan-500 to-blue-600",
//     leads: 154,
//     converted: 41,
//     revenue: 2460000,
//     lastActive: "12 minutes ago",
//     joined: "05 Mar 2026",
//   },
//   {
//     id: 4,
//     name: "Sneha Kapoor",
//     email: "sneha@example.com",
//     phone: "+91 90000 00004",
//     role: "Sales Executive",
//     department: "Sales",
//     status: "Active",
//     initials: "SK",
//     color: "from-rose-500 to-orange-500",
//     leads: 128,
//     converted: 38,
//     revenue: 2240000,
//     lastActive: "35 minutes ago",
//     joined: "21 Mar 2026",
//   },
//   {
//     id: 5,
//     name: "Karan Patel",
//     email: "karan@example.com",
//     phone: "+91 90000 00005",
//     role: "Admin",
//     department: "Operations",
//     status: "Active",
//     initials: "KP",
//     color: "from-emerald-500 to-teal-600",
//     leads: 92,
//     converted: 29,
//     revenue: 1740000,
//     lastActive: "2 hours ago",
//     joined: "10 Apr 2026",
//   },
//   {
//     id: 6,
//     name: "Ananya Das",
//     email: "ananya@example.com",
//     phone: "+91 90000 00006",
//     role: "Support",
//     department: "Customer Support",
//     status: "Active",
//     initials: "AD",
//     color: "from-violet-500 to-indigo-600",
//     leads: 76,
//     converted: 18,
//     revenue: 1080000,
//     lastActive: "1 hour ago",
//     joined: "28 Apr 2026",
//   },
//   {
//     id: 7,
//     name: "Vikram Singh",
//     email: "vikram@example.com",
//     phone: "+91 90000 00007",
//     role: "Sales Executive",
//     department: "Sales",
//     status: "Invited",
//     initials: "VS",
//     color: "from-amber-500 to-orange-600",
//     leads: 0,
//     converted: 0,
//     revenue: 0,
//     lastActive: "Invitation pending",
//     joined: "—",
//   },
//   {
//     id: 8,
//     name: "Neha Gupta",
//     email: "neha@example.com",
//     phone: "+91 90000 00008",
//     role: "Support",
//     department: "Customer Support",
//     status: "Inactive",
//     initials: "NG",
//     color: "from-slate-500 to-slate-700",
//     leads: 64,
//     converted: 12,
//     revenue: 720000,
//     lastActive: "14 days ago",
//     joined: "16 May 2026",
//   },
// ];

// const roleOptions: Role[] = [
//   "Super Admin",
//   "Admin",
//   "Manager",
//   "Sales Executive",
//   "Support",
// ];

// const departmentOptions: Department[] = [
//   "Management",
//   "Sales",
//   "Operations",
//   "Customer Support",
// ];

// const roleDescriptions = [
//   {
//     role: "Super Admin",
//     description: "Full access to all modules, settings and permissions.",
//     icon: Crown,
//     color: "bg-violet-50 text-violet-700",
//   },
//   {
//     role: "Admin",
//     description: "Manage employees, operations and CRM configuration.",
//     icon: ShieldCheck,
//     color: "bg-blue-50 text-blue-700",
//   },
//   {
//     role: "Manager",
//     description: "Supervise teams, leads, campaigns and performance.",
//     icon: BriefcaseBusiness,
//     color: "bg-amber-50 text-amber-700",
//   },
//   {
//     role: "Sales Executive",
//     description: "Manage assigned leads, follow-ups and conversions.",
//     icon: TrendingUp,
//     color: "bg-emerald-50 text-emerald-700",
//   },
//   {
//     role: "Support",
//     description: "Handle customer inquiries and assigned conversations.",
//     icon: Users,
//     color: "bg-slate-100 text-slate-700",
//   },
// ];

// const activityFeed = [
//   {
//     name: "Priya Mehta",
//     action: "converted a new loan lead",
//     time: "12 min ago",
//     icon: CheckCircle2,
//     color: "bg-emerald-50 text-emerald-600",
//   },
//   {
//     name: "Rohit Verma",
//     action: "updated a customer's application",
//     time: "28 min ago",
//     icon: BriefcaseBusiness,
//     color: "bg-blue-50 text-blue-600",
//   },
//   {
//     name: "Karan Patel",
//     action: "updated team permissions",
//     time: "1 hour ago",
//     icon: ShieldCheck,
//     color: "bg-violet-50 text-violet-600",
//   },
//   {
//     name: "Sneha Kapoor",
//     action: "completed a lead follow-up",
//     time: "2 hours ago",
//     icon: Phone,
//     color: "bg-amber-50 text-amber-600",
//   },
// ];

// function formatMoney(value: number) {
//   if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
//   if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
//   return `₹${value.toLocaleString("en-IN")}`;
// }

// function Avatar({
//   member,
//   size = "md",
// }: {
//   member: Member;
//   size?: "sm" | "md" | "lg";
// }) {
//   const sizes = {
//     sm: "h-9 w-9 text-xs",
//     md: "h-11 w-11 text-sm",
//     lg: "h-16 w-16 text-lg",
//   };

//   return (
//     <div
//       className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${member.color} ${sizes[size]} font-bold text-white shadow-sm`}
//     >
//       {member.initials}
//     </div>
//   );
// }

// function StatusBadge({ status }: { status: Status }) {
//   const styles = {
//     Active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//     Invited: "bg-amber-50 text-amber-700 ring-amber-200",
//     Inactive: "bg-slate-100 text-slate-600 ring-slate-200",
//   };

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${styles[status]}`}
//     >
//       <span
//         className={`h-1.5 w-1.5 rounded-full ${
//           status === "Active"
//             ? "bg-emerald-500"
//             : status === "Invited"
//               ? "bg-amber-500"
//               : "bg-slate-400"
//         }`}
//       />
//       {status}
//     </span>
//   );
// }

// function RoleBadge({ role }: { role: Role }) {
//   const styles: Record<Role, string> = {
//     "Super Admin": "bg-violet-50 text-violet-700",
//     Admin: "bg-blue-50 text-blue-700",
//     Manager: "bg-amber-50 text-amber-700",
//     "Sales Executive": "bg-emerald-50 text-emerald-700",
//     Support: "bg-slate-100 text-slate-600",
//   };

//   return (
//     <span
//       className={`inline-flex rounded-lg px-2.5 py-1 text-[11px] font-bold ${styles[role]}`}
//     >
//       {role}
//     </span>
//   );
// }

// function MetricCard({
//   label,
//   value,
//   icon: Icon,
//   detail,
//   color,
// }: {
//   label: string;
//   value: string | number;
//   icon: React.ElementType;
//   detail: string;
//   color: string;
// }) {
//   return (
//     <div className="group rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_3px_20px_rgba(15,23,42,0.025)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
//       <div className="flex items-start justify-between gap-3">
//         <div>
//           <p className="text-[13px] font-medium text-slate-500">{label}</p>
//           <h3 className="mt-3 text-[29px] font-bold tracking-tight text-slate-950">
//             {value}
//           </h3>
//         </div>
//         <div
//           className={`flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}
//         >
//           <Icon size={20} strokeWidth={1.9} />
//         </div>
//       </div>
//       <p className="mt-3 text-xs text-slate-400">{detail}</p>
//     </div>
//   );
// }

// export default function TeamPage() {
//   const [members, setMembers] = useState<Member[]>(initialMembers);
//   const [search, setSearch] = useState("");
//   const [department, setDepartment] = useState("All departments");
//   const [status, setStatus] = useState("All statuses");
//   const [view, setView] = useState<"grid" | "list">("grid");
//   const [activeTab, setActiveTab] = useState<"members" | "roles">("members");
//   const [showInvite, setShowInvite] = useState(false);
//   const [selectedMember, setSelectedMember] = useState<Member | null>(null);
//   const [menuId, setMenuId] = useState<number | null>(null);
//   const [toast, setToast] = useState("");
//   const [inviteName, setInviteName] = useState("");
//   const [inviteEmail, setInviteEmail] = useState("");
//   const [inviteRole, setInviteRole] = useState<Role>("Sales Executive");
//   const [inviteDepartment, setInviteDepartment] =
//     useState<Department>("Sales");

//   const activeMembers = members.filter((m) => m.status === "Active");
//   const invitedMembers = members.filter((m) => m.status === "Invited");

//   const filteredMembers = useMemo(() => {
//     return members.filter((member) => {
//       const q = search.toLowerCase();
//       const matchesSearch =
//         member.name.toLowerCase().includes(q) ||
//         member.email.toLowerCase().includes(q) ||
//         member.role.toLowerCase().includes(q);

//       const matchesDepartment =
//         department === "All departments" ||
//         member.department === department;

//       const matchesStatus =
//         status === "All statuses" || member.status === status;

//       return matchesSearch && matchesDepartment && matchesStatus;
//     });
//   }, [members, search, department, status]);

//   const totalLeads = activeMembers.reduce((sum, m) => sum + m.leads, 0);
//   const totalConverted = activeMembers.reduce(
//     (sum, m) => sum + m.converted,
//     0
//   );

//   function notify(message: string) {
//     setToast(message);
//   }

//   function changeStatus(id: number, nextStatus: Status) {
//     setMembers((current) =>
//       current.map((member) =>
//         member.id === id ? { ...member, status: nextStatus } : member
//       )
//     );
//     setSelectedMember((current) =>
//       current?.id === id ? { ...current, status: nextStatus } : current
//     );
//     setMenuId(null);
//     notify(`Team member status updated to ${nextStatus} locally.`);
//   }

//   function inviteMember() {
//     if (!inviteName.trim() || !inviteEmail.trim()) {
//       notify("Please enter the employee's name and email address.");
//       return;
//     }

//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail)) {
//       notify("Please enter a valid email address.");
//       return;
//     }

//     if (
//       members.some(
//         (member) =>
//           member.email.toLowerCase() === inviteEmail.trim().toLowerCase()
//       )
//     ) {
//       notify("This email address already exists in the team.");
//       return;
//     }

//     const initials = inviteName
//       .trim()
//       .split(/\s+/)
//       .slice(0, 2)
//       .map((word) => word[0]?.toUpperCase() || "")
//       .join("");

//     const newMember: Member = {
//       id: Date.now(),
//       name: inviteName.trim(),
//       email: inviteEmail.trim(),
//       phone: "—",
//       role: inviteRole,
//       department: inviteDepartment,
//       status: "Invited",
//       initials,
//       color: "from-indigo-500 to-blue-600",
//       leads: 0,
//       converted: 0,
//       revenue: 0,
//       lastActive: "Invitation pending",
//       joined: "—",
//     };

//     setMembers((current) => [newMember, ...current]);
//     setShowInvite(false);
//     setInviteName("");
//     setInviteEmail("");
//     notify(
//       "Member added as invited in this demo. No invitation email has been sent."
//     );
//   }

//   function exportCSV() {
//     const rows = [
//       [
//         "Name",
//         "Email",
//         "Phone",
//         "Role",
//         "Department",
//         "Status",
//         "Leads",
//         "Converted",
//         "Loan Value",
//       ],
//       ...filteredMembers.map((m) => [
//         m.name,
//         m.email,
//         m.phone,
//         m.role,
//         m.department,
//         m.status,
//         m.leads,
//         m.converted,
//         m.revenue,
//       ]),
//     ];

//     const csv = rows
//       .map((row) =>
//         row
//           .map((value) => `"${String(value).replace(/"/g, '""')}"`)
//           .join(",")
//       )
//       .join("\r\n");

//     const blob = new Blob(["\uFEFF", csv], {
//       type: "text/csv;charset=utf-8;",
//     });

//     const url = URL.createObjectURL(blob);
//     const anchor = document.createElement("a");
//     anchor.href = url;
//     anchor.download = "aarya-team-members.csv";
//     anchor.click();
//     URL.revokeObjectURL(url);
//   }

//   return (
//     <div className="min-h-screen bg-[#f7f9fc] text-slate-900">
//       <div className="mx-auto max-w-[1600px] space-y-7 py-6">
//         {/* Header */}
//         <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
//           <div>
//             <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-400">
//               <span>Workspace</span>
//               <ChevronRight size={13} />
//               <span className="text-slate-700">Team management</span>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf0ff] text-[#315be8]">
//                 <Users size={24} />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold tracking-tight text-[#111b35] sm:text-[30px]">
//                   Team Management
//                 </h1>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Manage your people, permissions and performance in one place.
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-wrap items-center gap-2.5">
//             <button
//               onClick={exportCSV}
//               className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
//             >
//               <Download size={16} />
//               Export
//             </button>

//             <button
//               onClick={() => setShowInvite(true)}
//               className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2855df] px-5 text-sm font-semibold text-white shadow-[0_5px_14px_rgba(40,85,223,0.2)] transition hover:bg-[#1c43c1]"
//             >
//               <UserPlus size={17} />
//               Invite member
//             </button>
//           </div>
//         </div>

//         {toast && (
//           <div className="flex items-center justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
//             <span>{toast}</span>
//             <button onClick={() => setToast("")} aria-label="Dismiss">
//               <X size={16} />
//             </button>
//           </div>
//         )}

//         {/* Metrics */}
//         <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           <MetricCard
//             label="Total team members"
//             value={members.length}
//             icon={Users}
//             detail="All registered team members"
//             color="bg-blue-50 text-blue-600"
//           />
//           <MetricCard
//             label="Active employees"
//             value={activeMembers.length}
//             icon={UserCheck}
//             detail="Currently active in the workspace"
//             color="bg-emerald-50 text-emerald-600"
//           />
//           <MetricCard
//             label="Pending invitations"
//             value={invitedMembers.length}
//             icon={Mail}
//             detail="Awaiting team onboarding"
//             color="bg-amber-50 text-amber-600"
//           />
//           <MetricCard
//             label="Team conversion rate"
//             value={
//               totalLeads
//                 ? `${((totalConverted / totalLeads) * 100).toFixed(1)}%`
//                 : "0%"
//             }
//             icon={TrendingUp}
//             detail="Based on sample assigned lead metrics"
//             color="bg-violet-50 text-violet-600"
//           />
//         </div>

//         {/* Team feature banner */}
//         <section className="relative overflow-hidden rounded-[24px] bg-[#101c39] px-6 py-6 text-white shadow-lg shadow-slate-900/10 sm:px-8 lg:py-7">
//           <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
//           <div className="pointer-events-none absolute bottom-[-140px] right-1/4 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
//             <div className="max-w-2xl">
//               <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-blue-100">
//                 <Sparkles size={13} />
//                 TEAM WORKSPACE
//               </div>
//               <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
//                 Empower your team. Accelerate growth.
//               </h2>
//               <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
//                 Keep your loan advisors, operations and support teams aligned
//                 with clear responsibilities and streamlined access.
//               </p>
//             </div>

//             <div className="flex items-center gap-6 sm:gap-9">
//               <div>
//                 <p className="text-2xl font-bold">{totalLeads}</p>
//                 <p className="mt-1 text-xs text-slate-400">Assigned leads</p>
//               </div>
//               <div className="h-11 w-px bg-white/15" />
//               <div>
//                 <p className="text-2xl font-bold">{totalConverted}</p>
//                 <p className="mt-1 text-xs text-slate-400">Conversions</p>
//               </div>
//               <div className="h-11 w-px bg-white/15" />
//               <div>
//                 <p className="text-2xl font-bold">
//                   {departmentOptions.length}
//                 </p>
//                 <p className="mt-1 text-xs text-slate-400">Departments</p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Main section */}
//         <section className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-sm">
//           <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6 lg:flex-row lg:items-center">
//             <div className="flex items-center gap-6">
//               <button
//                 onClick={() => setActiveTab("members")}
//                 className={`relative pb-1 text-sm font-bold transition ${
//                   activeTab === "members"
//                     ? "text-blue-600"
//                     : "text-slate-400 hover:text-slate-700"
//                 }`}
//               >
//                 Team members
//                 <span className="ml-2 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
//                   {members.length}
//                 </span>
//                 {activeTab === "members" && (
//                   <span className="absolute -bottom-[21px] left-0 h-[2px] w-full bg-blue-600" />
//                 )}
//               </button>

//               <button
//                 onClick={() => setActiveTab("roles")}
//                 className={`relative pb-1 text-sm font-bold transition ${
//                   activeTab === "roles"
//                     ? "text-blue-600"
//                     : "text-slate-400 hover:text-slate-700"
//                 }`}
//               >
//                 Roles & permissions
//                 {activeTab === "roles" && (
//                   <span className="absolute -bottom-[21px] left-0 h-[2px] w-full bg-blue-600" />
//                 )}
//               </button>
//             </div>

//             {activeTab === "members" && (
//               <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
//                 <button
//                   onClick={() => setView("grid")}
//                   aria-label="Grid view"
//                   className={`rounded-lg p-2 transition ${
//                     view === "grid"
//                       ? "bg-white text-blue-600 shadow-sm"
//                       : "text-slate-400 hover:text-slate-700"
//                   }`}
//                 >
//                   <LayoutGrid size={17} />
//                 </button>
//                 <button
//                   onClick={() => setView("list")}
//                   aria-label="List view"
//                   className={`rounded-lg p-2 transition ${
//                     view === "list"
//                       ? "bg-white text-blue-600 shadow-sm"
//                       : "text-slate-400 hover:text-slate-700"
//                   }`}
//                 >
//                   <List size={17} />
//                 </button>
//               </div>
//             )}
//           </div>

//           {activeTab === "members" ? (
//             <>
//               {/* Filters */}
//               <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:px-6 xl:flex-row xl:items-center xl:justify-between">
//                 <div className="relative w-full xl:max-w-[360px]">
//                   <Search
//                     size={17}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                   <input
//                     value={search}
//                     onChange={(event) => setSearch(event.target.value)}
//                     placeholder="Search members by name, email or role..."
//                     className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
//                   />
//                 </div>

//                 <div className="flex flex-wrap items-center gap-2.5">
//                   <div className="relative">
//                     <select
//                       value={department}
//                       onChange={(event) => setDepartment(event.target.value)}
//                       className="h-11 appearance-none rounded-xl border border-slate-200 bg-white pl-4 pr-9 text-sm font-medium text-slate-600 outline-none focus:border-blue-400"
//                     >
//                       <option>All departments</option>
//                       {departmentOptions.map((item) => (
//                         <option key={item}>{item}</option>
//                       ))}
//                     </select>
//                     <ChevronDown
//                       size={14}
//                       className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//                     />
//                   </div>

//                   <div className="relative">
//                     <select
//                       value={status}
//                       onChange={(event) => setStatus(event.target.value)}
//                       className="h-11 appearance-none rounded-xl border border-slate-200 bg-white pl-4 pr-9 text-sm font-medium text-slate-600 outline-none focus:border-blue-400"
//                     >
//                       <option>All statuses</option>
//                       <option>Active</option>
//                       <option>Invited</option>
//                       <option>Inactive</option>
//                     </select>
//                     <ChevronDown
//                       size={14}
//                       className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//                     />
//                   </div>

//                   {(search ||
//                     department !== "All departments" ||
//                     status !== "All statuses") && (
//                     <button
//                       onClick={() => {
//                         setSearch("");
//                         setDepartment("All departments");
//                         setStatus("All statuses");
//                       }}
//                       className="text-xs font-semibold text-blue-600 hover:underline"
//                     >
//                       Clear filters
//                     </button>
//                   )}
//                 </div>
//               </div>

//               <div className="px-5 pb-6 pt-5 sm:px-6">
//                 <div className="mb-4 flex items-center justify-between">
//                   <p className="text-sm font-semibold text-slate-800">
//                     All members
//                     <span className="ml-2 text-xs font-normal text-slate-400">
//                       ({filteredMembers.length} results)
//                     </span>
//                   </p>
//                   <p className="hidden text-xs text-slate-400 sm:block">
//                     Demo employee directory
//                   </p>
//                 </div>

//                 {filteredMembers.length === 0 ? (
//                   <div className="flex flex-col items-center justify-center py-20 text-center">
//                     <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
//                       <Users size={28} />
//                     </div>
//                     <h3 className="mt-4 font-bold text-slate-900">
//                       No team members found
//                     </h3>
//                     <p className="mt-2 text-sm text-slate-500">
//                       Try changing your search or filter criteria.
//                     </p>
//                   </div>
//                 ) : view === "grid" ? (
//                   <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
//                     {filteredMembers.map((member) => {
//                       const conversionRate = member.leads
//                         ? ((member.converted / member.leads) * 100).toFixed(1)
//                         : "0";

//                       return (
//                         <div
//                           key={member.id}
//                           className="group relative rounded-[20px] border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_35px_rgba(30,64,175,0.08)]"
//                         >
//                           <div className="flex items-start justify-between">
//                             <Avatar member={member} size="lg" />
//                             <div className="relative">
//                               <button
//                                 onClick={() =>
//                                   setMenuId(
//                                     menuId === member.id ? null : member.id
//                                   )
//                                 }
//                                 aria-label={`Actions for ${member.name}`}
//                                 className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
//                               >
//                                 <Ellipsis size={20} />
//                               </button>

//                               {menuId === member.id && (
//                                 <div className="absolute right-0 top-10 z-20 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl">
//                                   <button
//                                     onClick={() => {
//                                       setSelectedMember(member);
//                                       setMenuId(null);
//                                     }}
//                                     className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
//                                   >
//                                     <Eye size={15} />
//                                     View profile
//                                   </button>
//                                   <button
//                                     onClick={() =>
//                                       changeStatus(
//                                         member.id,
//                                         member.status === "Inactive"
//                                           ? "Active"
//                                           : "Inactive"
//                                       )
//                                     }
//                                     className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
//                                   >
//                                     <UserCog size={15} />
//                                     {member.status === "Inactive"
//                                       ? "Activate member"
//                                       : "Deactivate member"}
//                                   </button>
//                                 </div>
//                               )}
//                             </div>
//                           </div>

//                           <div className="mt-4">
//                             <div className="flex flex-wrap items-center gap-2">
//                               <h3 className="text-[16px] font-bold text-slate-900">
//                                 {member.name}
//                               </h3>
//                               {member.role === "Super Admin" && (
//                                 <BadgeCheck
//                                   size={16}
//                                   className="text-blue-600"
//                                 />
//                               )}
//                             </div>
//                             <p className="mt-1 truncate text-xs text-slate-500">
//                               {member.email}
//                             </p>
//                             <div className="mt-3 flex flex-wrap items-center gap-2">
//                               <RoleBadge role={member.role} />
//                               <StatusBadge status={member.status} />
//                             </div>
//                           </div>

//                           <div className="mt-5 grid grid-cols-3 divide-x divide-slate-100 rounded-xl bg-slate-50 px-2 py-4 text-center">
//                             <div>
//                               <p className="text-lg font-bold text-slate-900">
//                                 {member.leads}
//                               </p>
//                               <p className="mt-1 text-[10px] font-medium text-slate-400">
//                                 Leads
//                               </p>
//                             </div>
//                             <div>
//                               <p className="text-lg font-bold text-slate-900">
//                                 {member.converted}
//                               </p>
//                               <p className="mt-1 text-[10px] font-medium text-slate-400">
//                                 Converted
//                               </p>
//                             </div>
//                             <div>
//                               <p className="text-lg font-bold text-slate-900">
//                                 {conversionRate}%
//                               </p>
//                               <p className="mt-1 text-[10px] font-medium text-slate-400">
//                                 Conversion
//                               </p>
//                             </div>
//                           </div>

//                           <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
//                             <div className="flex items-center gap-1.5 text-xs text-slate-400">
//                               <Clock3 size={13} />
//                               <span>{member.lastActive}</span>
//                             </div>
//                             <button
//                               onClick={() => setSelectedMember(member)}
//                               className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 transition hover:gap-2.5"
//                             >
//                               View profile
//                               <ArrowRight size={14} />
//                             </button>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 ) : (
//                   <div className="overflow-x-auto rounded-xl border border-slate-200">
//                     <table className="w-full min-w-[950px] text-left">
//                       <thead className="bg-slate-50">
//                         <tr className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
//                           <th className="px-5 py-4">Member</th>
//                           <th className="px-5 py-4">Role</th>
//                           <th className="px-5 py-4">Department</th>
//                           <th className="px-5 py-4">Status</th>
//                           <th className="px-5 py-4">Leads</th>
//                           <th className="px-5 py-4">Converted</th>
//                           <th className="px-5 py-4">Last active</th>
//                           <th className="px-5 py-4 text-right">Action</th>
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-slate-100">
//                         {filteredMembers.map((member) => (
//                           <tr
//                             key={member.id}
//                             className="transition hover:bg-slate-50/70"
//                           >
//                             <td className="px-5 py-4">
//                               <div className="flex items-center gap-3">
//                                 <Avatar member={member} size="sm" />
//                                 <div>
//                                   <p className="text-sm font-bold text-slate-800">
//                                     {member.name}
//                                   </p>
//                                   <p className="mt-0.5 text-xs text-slate-400">
//                                     {member.email}
//                                   </p>
//                                 </div>
//                               </div>
//                             </td>
//                             <td className="px-5 py-4">
//                               <RoleBadge role={member.role} />
//                             </td>
//                             <td className="px-5 py-4 text-xs text-slate-600">
//                               {member.department}
//                             </td>
//                             <td className="px-5 py-4">
//                               <StatusBadge status={member.status} />
//                             </td>
//                             <td className="px-5 py-4 text-sm font-semibold text-slate-800">
//                               {member.leads}
//                             </td>
//                             <td className="px-5 py-4 text-sm font-semibold text-slate-800">
//                               {member.converted}
//                             </td>
//                             <td className="px-5 py-4 text-xs text-slate-500">
//                               {member.lastActive}
//                             </td>
//                             <td className="px-5 py-4 text-right">
//                               <button
//                                 onClick={() => setSelectedMember(member)}
//                                 className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
//                                 aria-label={`View ${member.name}`}
//                               >
//                                 <ArrowUpRight size={17} />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>
//             </>
//           ) : (
//             <div className="p-5 sm:p-6">
//               <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//                 <div>
//                   <h3 className="text-lg font-bold text-slate-900">
//                     Access roles
//                   </h3>
//                   <p className="mt-1 text-sm text-slate-500">
//                     Overview of available team permission levels.
//                   </p>
//                 </div>
//                 <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
//                   <LockKeyhole size={14} />
//                   Role-based access control
//                 </div>
//               </div>

//               <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
//                 {roleDescriptions.map((role) => {
//                   const Icon = role.icon;
//                   const count = members.filter(
//                     (member) => member.role === role.role
//                   ).length;

//                   return (
//                     <div
//                       key={role.role}
//                       className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-md"
//                     >
//                       <div className="flex items-start justify-between">
//                         <div
//                           className={`flex h-11 w-11 items-center justify-center rounded-xl ${role.color}`}
//                         >
//                           <Icon size={21} />
//                         </div>
//                         <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
//                           {count} members
//                         </span>
//                       </div>
//                       <h4 className="mt-4 font-bold text-slate-900">
//                         {role.role}
//                       </h4>
//                       <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">
//                         {role.description}
//                       </p>
//                       <div className="mt-4 border-t border-slate-100 pt-4">
//                         <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
//                           <ShieldCheck size={14} />
//                           Permission template
//                         </span>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>

//               <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
//                 These roles are UI permission templates. Actual access must
//                 be enforced by your backend for every API endpoint and
//                 protected action.
//               </div>
//             </div>
//           )}
//         </section>

//         {/* Bottom widgets */}
//         <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
//           {/* Top performers */}
//           <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
//             <div className="flex items-center justify-between gap-3">
//               <div>
//                 <div className="mb-1 flex items-center gap-2">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
//                     <Crown size={17} />
//                   </div>
//                   <h2 className="font-bold text-slate-900">
//                     Top performers
//                   </h2>
//                 </div>
//                 <p className="text-xs text-slate-400">
//                   Ranked by sample converted leads
//                 </p>
//               </div>
//               <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-500">
//                 All time
//               </span>
//             </div>

//             <div className="mt-5 space-y-4">
//               {[...activeMembers]
//                 .sort((a, b) => b.converted - a.converted)
//                 .slice(0, 4)
//                 .map((member, index) => {
//                   const max = Math.max(
//                     ...activeMembers.map((m) => m.converted),
//                     1
//                   );
//                   return (
//                     <div key={member.id} className="flex items-center gap-3">
//                       <span className="w-4 text-xs font-bold text-slate-400">
//                         {String(index + 1).padStart(2, "0")}
//                       </span>
//                       <Avatar member={member} size="sm" />
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center justify-between gap-3">
//                           <p className="truncate text-sm font-bold text-slate-800">
//                             {member.name}
//                           </p>
//                           <p className="shrink-0 text-xs font-bold text-slate-700">
//                             {member.converted} conversions
//                           </p>
//                         </div>
//                         <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
//                           <div
//                             className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"
//                             style={{
//                               width: `${(member.converted / max) * 100}%`,
//                             }}
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}
//             </div>
//           </section>

//           {/* Recent activity */}
//           <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h2 className="font-bold text-slate-900">
//                   Recent team activity
//                 </h2>
//                 <p className="mt-1 text-xs text-slate-400">
//                   Sample workspace events
//                 </p>
//               </div>
//               <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                 <Activity size={18} />
//               </div>
//             </div>

//             <div className="mt-5 space-y-0">
//               {activityFeed.map((item, index) => {
//                 const Icon = item.icon;
//                 return (
//                   <div key={index} className="flex gap-3">
//                     <div className="flex flex-col items-center">
//                       <div
//                         className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.color}`}
//                       >
//                         <Icon size={16} />
//                       </div>
//                       {index !== activityFeed.length - 1 && (
//                         <div className="my-1 w-px flex-1 bg-slate-100" />
//                       )}
//                     </div>
//                     <div className="pb-5">
//                       <p className="text-sm leading-5 text-slate-600">
//                         <span className="font-bold text-slate-900">
//                           {item.name}
//                         </span>{" "}
//                         {item.action}
//                       </p>
//                       <p className="mt-1.5 text-xs text-slate-400">
//                         {item.time}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </section>
//         </div>

//         <p className="pb-3 text-center text-xs text-slate-400">
//           Aarya Loans Solution · Team Management · Demo data
//         </p>
//       </div>

//       {/* Invite modal */}
//       {showInvite && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) setShowInvite(false);
//           }}
//         >
//           <div className="w-full max-w-lg overflow-hidden rounded-[24px] bg-white shadow-2xl">
//             <div className="flex items-start justify-between border-b border-slate-100 p-6">
//               <div className="flex gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                   <UserPlus size={21} />
//                 </div>
//                 <div>
//                   <h2 className="text-lg font-bold text-slate-900">
//                     Invite team member
//                   </h2>
//                   <p className="mt-1 text-sm text-slate-500">
//                     Add a new member to your workspace.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 onClick={() => setShowInvite(false)}
//                 className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
//                 aria-label="Close invite modal"
//               >
//                 <X size={19} />
//               </button>
//             </div>

//             <form
//               onSubmit={(event) => {
//                 event.preventDefault();
//                 inviteMember();
//               }}
//               className="space-y-4 p-6"
//             >
//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-slate-700">
//                   Full name
//                 </label>
//                 <input
//                   value={inviteName}
//                   onChange={(event) => setInviteName(event.target.value)}
//                   placeholder="Enter employee name"
//                   required
//                   className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1.5 block text-xs font-bold text-slate-700">
//                   Work email
//                 </label>
//                 <input
//                   type="email"
//                   value={inviteEmail}
//                   onChange={(event) => setInviteEmail(event.target.value)}
//                   placeholder="employee@company.com"
//                   required
//                   className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
//                 />
//               </div>

//               <div className="grid gap-4 sm:grid-cols-2">
//                 <div>
//                   <label className="mb-1.5 block text-xs font-bold text-slate-700">
//                     Assign role
//                   </label>
//                   <select
//                     value={inviteRole}
//                     onChange={(event) =>
//                       setInviteRole(event.target.value as Role)
//                     }
//                     className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500"
//                   >
//                     {roleOptions.map((role) => (
//                       <option key={role}>{role}</option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-1.5 block text-xs font-bold text-slate-700">
//                     Department
//                   </label>
//                   <select
//                     value={inviteDepartment}
//                     onChange={(event) =>
//                       setInviteDepartment(event.target.value as Department)
//                     }
//                     className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500"
//                   >
//                     {departmentOptions.map((item) => (
//                       <option key={item}>{item}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex gap-2.5 rounded-xl bg-blue-50 p-3.5">
//                 <ShieldCheck
//                   size={18}
//                   className="mt-0.5 shrink-0 text-blue-600"
//                 />
//                 <p className="text-xs leading-5 text-blue-900">
//                   This demo adds the employee to the local directory. Actual
//                   invitations, authentication and permissions require backend
//                   integration.
//                 </p>
//               </div>

//               <div className="flex justify-end gap-2.5 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setShowInvite(false)}
//                   className="h-11 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700"
//                 >
//                   <UserPlus size={16} />
//                   Add invitation
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Member details drawer */}
//       {selectedMember && (
//         <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]">
//           <button
//             className="absolute inset-0 cursor-default"
//             onClick={() => setSelectedMember(null)}
//             aria-label="Close profile"
//           />
//           <aside className="relative z-10 flex h-full w-full max-w-[480px] flex-col overflow-y-auto bg-white shadow-2xl">
//             <div className="flex items-center justify-between border-b border-slate-100 p-6">
//               <div>
//                 <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
//                   Employee profile
//                 </p>
//                 <h2 className="mt-1 text-lg font-bold text-slate-900">
//                   Member details
//                 </h2>
//               </div>
//               <button
//                 onClick={() => setSelectedMember(null)}
//                 className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
//                 aria-label="Close"
//               >
//                 <X size={19} />
//               </button>
//             </div>

//             <div className="p-6">
//               <div className="flex flex-col items-center rounded-2xl bg-gradient-to-b from-slate-50 to-white p-6 text-center">
//                 <Avatar member={selectedMember} size="lg" />
//                 <h3 className="mt-4 text-xl font-bold text-slate-900">
//                   {selectedMember.name}
//                 </h3>
//                 <p className="mt-1 text-sm text-slate-500">
//                   {selectedMember.email}
//                 </p>
//                 <div className="mt-3 flex flex-wrap justify-center gap-2">
//                   <RoleBadge role={selectedMember.role} />
//                   <StatusBadge status={selectedMember.status} />
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <h4 className="text-sm font-bold text-slate-900">
//                   Contact information
//                 </h4>
//                 <div className="mt-3 space-y-3 rounded-xl border border-slate-200 p-4">
//                   {[
//                     {
//                       label: "Email address",
//                       value: selectedMember.email,
//                       icon: Mail,
//                     },
//                     {
//                       label: "Phone number",
//                       value: selectedMember.phone,
//                       icon: Phone,
//                     },
//                     {
//                       label: "Department",
//                       value: selectedMember.department,
//                       icon: BriefcaseBusiness,
//                     },
//                     {
//                       label: "Joined on",
//                       value: selectedMember.joined,
//                       icon: CalendarDays,
//                     },
//                   ].map((item) => {
//                     const Icon = item.icon;
//                     return (
//                       <div
//                         key={item.label}
//                         className="flex items-center gap-3 py-1"
//                       >
//                         <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
//                           <Icon size={16} />
//                         </div>
//                         <div className="min-w-0">
//                           <p className="text-[11px] text-slate-400">
//                             {item.label}
//                           </p>
//                           <p className="mt-0.5 break-all text-sm font-semibold text-slate-800">
//                             {item.value}
//                           </p>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <h4 className="text-sm font-bold text-slate-900">
//                   Performance overview
//                 </h4>
//                 <div className="mt-3 grid grid-cols-2 gap-3">
//                   {[
//                     { label: "Assigned leads", value: selectedMember.leads },
//                     { label: "Converted", value: selectedMember.converted },
//                     {
//                       label: "Conversion rate",
//                       value: selectedMember.leads
//                         ? `${(
//                             (selectedMember.converted /
//                               selectedMember.leads) *
//                             100
//                           ).toFixed(1)}%`
//                         : "0%",
//                     },
//                     {
//                       label: "Loan value",
//                       value: formatMoney(selectedMember.revenue),
//                     },
//                   ].map((item) => (
//                     <div
//                       key={item.label}
//                       className="rounded-xl border border-slate-200 bg-slate-50 p-4"
//                     >
//                       <p className="text-xs text-slate-500">{item.label}</p>
//                       <p className="mt-2 text-xl font-bold text-slate-900">
//                         {item.value}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="mt-6 flex items-center justify-between rounded-xl border border-slate-200 p-4">
//                 <div>
//                   <p className="text-sm font-bold text-slate-900">
//                     Account access
//                   </p>
//                   <p className="mt-1 text-xs text-slate-500">
//                     Current workspace status
//                   </p>
//                 </div>
//                 <StatusBadge status={selectedMember.status} />
//               </div>

//               <button
//                 onClick={() =>
//                   changeStatus(
//                     selectedMember.id,
//                     selectedMember.status === "Inactive"
//                       ? "Active"
//                       : "Inactive"
//                   )
//                 }
//                 className={`mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold ${
//                   selectedMember.status === "Inactive"
//                     ? "bg-emerald-600 text-white hover:bg-emerald-700"
//                     : "bg-rose-50 text-rose-700 hover:bg-rose-100"
//                 }`}
//               >
//                 {selectedMember.status === "Inactive" ? (
//                   <UserCheck size={17} />
//                 ) : (
//                   <UserX size={17} />
//                 )}
//                 {selectedMember.status === "Inactive"
//                   ? "Activate member"
//                   : "Deactivate member"}
//               </button>
//             </div>
//           </aside>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Copy,
  Crown,
  Download,
  Ellipsis,
  Eye,
  EyeOff,
  LayoutGrid,
  List,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserCog,
  UserPlus,
  Users,
  UserX,
  X,
} from "lucide-react";

import { api } from "@/lib/api-client";
import { CampaignStatusBadge } from "@/components/campaign-status-badge";
import {
  formatDateTime,
  formatNumber,
  type CampaignStatusApi,
} from "@/lib/campaign-ui";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type Role = "SUPER_ADMIN" | "ADMIN";
type Status = "ACTIVE" | "DISABLED";

type Member = {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: Status;
  createdAt: string;
  updatedAt: string;
  campaignsCreated: number;
  messagesSent: number;
  messagesFailed: number;
};

type Me = { id: number; name: string; email: string; role: Role };

type RecentCampaign = {
  id: number;
  campaignName: string;
  status: CampaignStatusApi;
  createdAt: string;
  createdBy?: { id: number; name: string };
};

type Notice = { type: "info" | "error"; text: string } | null;

const ROLE_LABELS: Record<Role, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
};

const STATUS_LABELS: Record<Status, string> = {
  ACTIVE: "Active",
  DISABLED: "Disabled",
};

const GRADIENTS = [
  "from-blue-600 to-indigo-700",
  "from-fuchsia-500 to-purple-600",
  "from-cyan-500 to-blue-600",
  "from-rose-500 to-orange-500",
  "from-emerald-500 to-teal-600",
  "from-violet-500 to-indigo-600",
  "from-amber-500 to-orange-600",
];

const PERMISSIONS: { label: string; superAdmin: boolean; admin: boolean }[] = [
  { label: "View dashboard and reports", superAdmin: true, admin: true },
  { label: "Add, import and manage contacts", superAdmin: true, admin: true },
  {
    label: "Record WhatsApp consent for contacts",
    superAdmin: true,
    admin: true,
  },
  { label: "Sync and view message templates", superAdmin: true, admin: true },
  {
    label: "Create, launch, pause and cancel campaigns",
    superAdmin: true,
    admin: true,
  },
  {
    label: "View delivery reports and retry failed messages",
    superAdmin: true,
    admin: true,
  },
  { label: "View WhatsApp account status", superAdmin: true, admin: true },
  {
    label: "Create and disable admin accounts",
    superAdmin: true,
    admin: false,
  },
  { label: "Reset admin passwords", superAdmin: true, admin: false },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function initialsOf(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() ?? "")
      .join("") || "?"
  );
}

function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function generatePassword(length = 16) {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";
  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (value) => chars[value % chars.length]).join("");
}

function csvEscape(value: string | number) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function Avatar({
  member,
  size = "md",
}: {
  member: Pick<Member, "id" | "name">;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "h-9 w-9 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-16 w-16 text-lg",
  };

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${
        GRADIENTS[member.id % GRADIENTS.length]
      } ${sizes[size]} font-bold text-white shadow-sm`}
    >
      {initialsOf(member.name)}
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  const active = status === "ACTIVE";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${
        active
          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
          : "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-slate-400"
        }`}
      />
      {STATUS_LABELS[status]}
    </span>
  );
}

function RoleBadge({ role }: { role: Role }) {
  return (
    <span
      className={`inline-flex rounded-lg px-2.5 py-1 text-[11px] font-bold ${
        role === "SUPER_ADMIN"
          ? "bg-violet-50 text-violet-700"
          : "bg-blue-50 text-blue-700"
      }`}
    >
      {ROLE_LABELS[role]}
    </span>
  );
}

function MetricCard({
  label,
  value,
  icon: Icon,
  detail,
  color,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  detail: string;
  color: string;
}) {
  return (
    <div className="group rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_3px_20px_rgba(15,23,42,0.025)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-medium text-slate-500">{label}</p>
          <h3 className="mt-3 text-[29px] font-bold tracking-tight text-slate-950">
            {value}
          </h3>
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}
        >
          <Icon size={20} strokeWidth={1.9} />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-400">{detail}</p>
    </div>
  );
}

function CopyButton({
  value,
  label = "Copy",
}: {
  value: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
    >
      {copied ? (
        <Check size={14} className="text-emerald-600" />
      ) : (
        <Copy size={14} />
      )}
      {copied ? "Copied" : label}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function TeamPage() {
  const [me, setMe] = useState<Me | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [recent, setRecent] = useState<RecentCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [roleFilter, setRoleFilter] = useState("All roles");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [activeTab, setActiveTab] = useState<"members" | "roles">("members");

  const [menuId, setMenuId] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  // Add admin modal
  const [showAdd, setShowAdd] = useState(false);
  const [addName, setAddName] = useState("");
  const [addEmail, setAddEmail] = useState("");
  const [addPassword, setAddPassword] = useState("");
  const [showAddPassword, setShowAddPassword] = useState(false);
  const [modalError, setModalError] = useState("");
  const [created, setCreated] = useState<{
    name: string;
    email: string;
    password: string;
  } | null>(null);

  // Profile drawer
  const [editName, setEditName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [drawerError, setDrawerError] = useState("");
  const [passwordSet, setPasswordSet] = useState<string | null>(null);

  const reload = () => setReloadKey((key) => key + 1);

  /* ---------------------------- data loading ---------------------------- */

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const meRes = await api<{ admin: Me }>("/api/auth/me");
        if (cancelled) return;
        setMe(meRes.admin);

        if (meRes.admin.role !== "SUPER_ADMIN") return;

        const [adminsRes, campaignsRes] = await Promise.all([
          api<{ admins: Member[] }>("/api/admins"),
          api<{ data: RecentCampaign[] }>("/api/campaigns?limit=5").catch(
            () => ({
              data: [] as RecentCampaign[],
            }),
          ),
        ]);

        if (cancelled) return;
        setMembers(adminsRes.admins);
        setRecent(campaignsRes.data);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Unable to load the team.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // Close the card menu when clicking elsewhere.
  useEffect(() => {
    if (menuId === null) return;

    const close = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest("[data-team-menu]")) {
        setMenuId(null);
      }
    };

    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuId]);

  /* ------------------------------ derived ------------------------------- */

  const selectedMember =
    members.find((member) => member.id === selectedId) ?? null;

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return members.filter((member) => {
      const matchesSearch =
        !query ||
        member.name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All statuses" ||
        STATUS_LABELS[member.status] === statusFilter;

      const matchesRole =
        roleFilter === "All roles" || ROLE_LABELS[member.role] === roleFilter;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [members, search, statusFilter, roleFilter]);

  const activeCount = members.filter((m) => m.status === "ACTIVE").length;
  const disabledCount = members.filter((m) => m.status === "DISABLED").length;
  const totalCampaigns = members.reduce(
    (sum, m) => sum + m.campaignsCreated,
    0,
  );
  const totalSent = members.reduce((sum, m) => sum + m.messagesSent, 0);

  const mostActive = [...members]
    .filter((m) => m.campaignsCreated > 0)
    .sort((a, b) => b.campaignsCreated - a.campaignsCreated)
    .slice(0, 4);
  const maxCampaigns = Math.max(
    ...mostActive.map((m) => m.campaignsCreated),
    1,
  );

  const hasFilters =
    search !== "" ||
    statusFilter !== "All statuses" ||
    roleFilter !== "All roles";

  /* ------------------------------- actions ------------------------------ */

  function showError(err: unknown) {
    setNotice({
      type: "error",
      text: err instanceof Error ? err.message : "Something went wrong.",
    });
  }

  function openAdd() {
    setAddName("");
    setAddEmail("");
    setAddPassword(generatePassword());
    setShowAddPassword(true);
    setModalError("");
    setCreated(null);
    setShowAdd(true);
  }

  async function createAdmin() {
    setModalError("");

    if (!addName.trim() || !addEmail.trim()) {
      setModalError("Enter the admin's name and email address.");
      return;
    }

    if (!EMAIL_RE.test(addEmail.trim())) {
      setModalError("Enter a valid email address.");
      return;
    }

    if (addPassword.length < 12) {
      setModalError("The password must be at least 12 characters.");
      return;
    }

    setBusy(true);

    try {
      await api("/api/admins", {
        method: "POST",
        json: {
          name: addName.trim(),
          email: addEmail.trim(),
          password: addPassword,
        },
      });

      setCreated({
        name: addName.trim(),
        email: addEmail.trim().toLowerCase(),
        password: addPassword,
      });
      reload();
    } catch (err) {
      setModalError(
        err instanceof Error ? err.message : "Could not create the admin.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function setStatus(member: Member, status: Status) {
    setMenuId(null);

    if (
      status === "DISABLED" &&
      !window.confirm(
        `Disable ${member.name}? They will be signed out of every request and cannot log in until re-enabled.`,
      )
    ) {
      return;
    }

    setBusy(true);

    try {
      await api(`/api/admins/${member.id}`, {
        method: "PATCH",
        json: { status },
      });

      setNotice({
        type: "info",
        text: `${member.name} is now ${STATUS_LABELS[status].toLowerCase()}.`,
      });
      reload();
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  }

  function openProfile(member: Member) {
    setSelectedId(member.id);
    setEditName(member.name);
    setNewPassword("");
    setShowNewPassword(false);
    setDrawerError("");
    setPasswordSet(null);
    setMenuId(null);
  }

  async function saveName() {
    if (!selectedMember) return;
    setDrawerError("");

    if (!editName.trim()) {
      setDrawerError("The name cannot be empty.");
      return;
    }

    if (editName.trim() === selectedMember.name) return;

    setBusy(true);

    try {
      await api(`/api/admins/${selectedMember.id}`, {
        method: "PATCH",
        json: { name: editName.trim() },
      });

      setNotice({ type: "info", text: "Name updated." });
      reload();
    } catch (err) {
      setDrawerError(
        err instanceof Error ? err.message : "Could not save the name.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword() {
    if (!selectedMember) return;
    setDrawerError("");

    if (newPassword.length < 12) {
      setDrawerError("The new password must be at least 12 characters.");
      return;
    }

    setBusy(true);

    try {
      await api(`/api/admins/${selectedMember.id}`, {
        method: "PATCH",
        json: { password: newPassword },
      });

      setPasswordSet(newPassword);
      setNewPassword("");
      setNotice({
        type: "info",
        text: `Password updated for ${selectedMember.name}.`,
      });
    } catch (err) {
      setDrawerError(
        err instanceof Error ? err.message : "Could not update the password.",
      );
    } finally {
      setBusy(false);
    }
  }

  function exportCsv() {
    const rows = [
      [
        "Name",
        "Email",
        "Role",
        "Status",
        "Campaigns created",
        "Messages sent",
        "Joined",
      ],
      ...filteredMembers.map((m) => [
        m.name,
        m.email,
        ROLE_LABELS[m.role],
        STATUS_LABELS[m.status],
        m.campaignsCreated,
        m.messagesSent,
        formatDay(m.createdAt),
      ]),
    ];

    const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "aarya-team-members.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function clearFilters() {
    setSearch("");
    setStatusFilter("All statuses");
    setRoleFilter("All roles");
  }

  /* ------------------------------ guard views --------------------------- */

  if (loading && !me) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <LoaderCircle
            size={24}
            className="mx-auto animate-spin text-blue-500"
          />
          <p className="mt-3 text-xs text-slate-400">Loading team...</p>
        </div>
      </div>
    );
  }

  if (error && !me) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="max-w-md text-center">
          <AlertCircle size={26} className="mx-auto text-rose-500" />
          <p className="mt-3 text-sm font-semibold text-slate-800">
            Unable to load the team
          </p>
          <p className="mt-1 text-xs text-slate-500">{error}</p>
          <button
            type="button"
            onClick={reload}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <RefreshCw size={15} /> Try again
          </button>
        </div>
      </div>
    );
  }

  if (me && me.role !== "SUPER_ADMIN") {
    return (
      <div className="mx-auto max-w-xl py-20 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
          <LockKeyhole size={26} />
        </div>
        <h1 className="mt-5 text-xl font-bold text-slate-900">
          Team management is for the Super Admin
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Your Admin account can create and manage campaigns, contacts and
          templates. Only the Super Admin can add or disable team members.
        </p>
        <Link
          href="/admin/campaigns"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          Go to campaigns <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  /* -------------------------------- render ------------------------------ */

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-900">
      <div className="mx-auto max-w-[1600px] space-y-7 py-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-400">
              <span>Workspace</span>
              <ChevronRight size={13} />
              <span className="text-slate-700">Team management</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf0ff] text-[#315be8]">
                <Users size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#111b35] sm:text-[30px]">
                  Team Management
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Manage the admins who create and run your WhatsApp campaigns.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={reload}
              disabled={loading}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <button
              type="button"
              onClick={exportCsv}
              disabled={filteredMembers.length === 0}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
            >
              <Download size={16} />
              Export
            </button>
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2855df] px-5 text-sm font-semibold text-white shadow-[0_5px_14px_rgba(40,85,223,0.2)] transition hover:bg-[#1c43c1]"
            >
              <UserPlus size={17} />
              Add admin
            </button>
          </div>
        </div>

        {(notice || error) && (
          <div
            className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-sm ${
              error || notice?.type === "error"
                ? "border-red-200 bg-red-50 text-red-800"
                : "border-blue-200 bg-blue-50 text-blue-800"
            }`}
          >
            <span>{error || notice?.text}</span>
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setError("");
              }}
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Team members"
            value={members.length}
            icon={Users}
            detail="Super Admin and admins"
            color="bg-blue-50 text-blue-600"
          />
          <MetricCard
            label="Active"
            value={activeCount}
            icon={UserCheck}
            detail="Can sign in and use the workspace"
            color="bg-emerald-50 text-emerald-600"
          />
          <MetricCard
            label="Disabled"
            value={disabledCount}
            icon={UserX}
            detail="Cannot sign in"
            color="bg-slate-100 text-slate-600"
          />
          <MetricCard
            label="Campaigns created"
            value={formatNumber(totalCampaigns)}
            icon={Send}
            detail="By all team members"
            color="bg-violet-50 text-violet-600"
          />
        </div>

        {/* Team feature banner */}
        <section className="relative overflow-hidden rounded-[24px] bg-[#101c39] px-6 py-6 text-white shadow-lg shadow-slate-900/10 sm:px-8 lg:py-7">
          <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="pointer-events-none absolute bottom-[-140px] right-1/4 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-blue-100">
                <Sparkles size={13} />
                TEAM WORKSPACE
              </div>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                One Super Admin. Admins who run the campaigns.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                The Super Admin controls team access. Admins create contacts,
                templates and campaigns, and watch the results.
              </p>
            </div>

            <div className="flex items-center gap-6 sm:gap-9">
              <div>
                <p className="text-2xl font-bold">
                  {formatNumber(totalCampaigns)}
                </p>
                <p className="mt-1 text-xs text-slate-400">Campaigns</p>
              </div>
              <div className="h-11 w-px bg-white/15" />
              <div>
                <p className="text-2xl font-bold">{formatNumber(totalSent)}</p>
                <p className="mt-1 text-xs text-slate-400">Messages sent</p>
              </div>
              <div className="h-11 w-px bg-white/15" />
              <div>
                <p className="text-2xl font-bold">{activeCount}</p>
                <p className="mt-1 text-xs text-slate-400">Active people</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main section */}
        <section className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveTab("members")}
                className={`relative pb-1 text-sm font-bold transition ${
                  activeTab === "members"
                    ? "text-blue-600"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                Team members
                <span className="ml-2 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                  {members.length}
                </span>
                {activeTab === "members" && (
                  <span className="absolute -bottom-[21px] left-0 h-[2px] w-full bg-blue-600" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("roles")}
                className={`relative pb-1 text-sm font-bold transition ${
                  activeTab === "roles"
                    ? "text-blue-600"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                Roles & permissions
                {activeTab === "roles" && (
                  <span className="absolute -bottom-[21px] left-0 h-[2px] w-full bg-blue-600" />
                )}
              </button>
            </div>

            {activeTab === "members" && (
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                  className={`rounded-lg p-2 transition ${
                    view === "grid"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <LayoutGrid size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => setView("list")}
                  aria-label="List view"
                  className={`rounded-lg p-2 transition ${
                    view === "list"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <List size={17} />
                </button>
              </div>
            )}
          </div>

          {activeTab === "members" ? (
            <>
              {/* Filters */}
              <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:px-6 xl:flex-row xl:items-center xl:justify-between">
                <div className="relative w-full xl:max-w-[360px]">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by name or email..."
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <select
                      value={roleFilter}
                      onChange={(event) => setRoleFilter(event.target.value)}
                      className="h-11 appearance-none rounded-xl border border-slate-200 bg-white pl-4 pr-9 text-sm font-medium text-slate-600 outline-none focus:border-blue-400"
                    >
                      <option>All roles</option>
                      <option>Super Admin</option>
                      <option>Admin</option>
                    </select>
                    <ChevronDown
                      size={14}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>

                  <div className="relative">
                    <select
                      value={statusFilter}
                      onChange={(event) => setStatusFilter(event.target.value)}
                      className="h-11 appearance-none rounded-xl border border-slate-200 bg-white pl-4 pr-9 text-sm font-medium text-slate-600 outline-none focus:border-blue-400"
                    >
                      <option>All statuses</option>
                      <option>Active</option>
                      <option>Disabled</option>
                    </select>
                    <ChevronDown
                      size={14}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>

                  {hasFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              </div>

              <div className="px-5 pb-6 pt-5 sm:px-6">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-800">
                    All members
                    <span className="ml-2 text-xs font-normal text-slate-400">
                      ({filteredMembers.length} results)
                    </span>
                  </p>
                </div>

                {loading && members.length === 0 ? (
                  <div className="flex items-center justify-center py-16">
                    <LoaderCircle
                      size={22}
                      className="animate-spin text-blue-500"
                    />
                  </div>
                ) : filteredMembers.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                      <Users size={28} />
                    </div>
                    <h3 className="mt-4 font-bold text-slate-900">
                      No team members found
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      {members.length === 0
                        ? "Add your first admin to get started."
                        : "Try changing your search or filter criteria."}
                    </p>
                  </div>
                ) : view === "grid" ? (
                  <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                    {filteredMembers.map((member) => {
                      const isMe = member.id === me?.id;
                      const isSuper = member.role === "SUPER_ADMIN";

                      return (
                        <div
                          key={member.id}
                          className="group relative rounded-[20px] border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_35px_rgba(30,64,175,0.08)]"
                        >
                          <div className="flex items-start justify-between">
                            <Avatar member={member} size="lg" />

                            {!isSuper && (
                              <div className="relative" data-team-menu>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMenuId(
                                      menuId === member.id ? null : member.id,
                                    )
                                  }
                                  aria-label={`Actions for ${member.name}`}
                                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
                                >
                                  <Ellipsis size={20} />
                                </button>

                                {menuId === member.id && (
                                  <div className="absolute right-0 top-10 z-20 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl">
                                    <button
                                      type="button"
                                      onClick={() => openProfile(member)}
                                      className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                    >
                                      <Eye size={15} />
                                      View and manage
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setStatus(
                                          member,
                                          member.status === "ACTIVE"
                                            ? "DISABLED"
                                            : "ACTIVE",
                                        )
                                      }
                                      className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                    >
                                      <UserCog size={15} />
                                      {member.status === "ACTIVE"
                                        ? "Disable admin"
                                        : "Enable admin"}
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          <div className="mt-4">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-[16px] font-bold text-slate-900">
                                {member.name}
                              </h3>
                              {isSuper && (
                                <BadgeCheck
                                  size={16}
                                  className="text-blue-600"
                                />
                              )}
                              {isMe && (
                                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
                                  You
                                </span>
                              )}
                            </div>
                            <p className="mt-1 truncate text-xs text-slate-500">
                              {member.email}
                            </p>
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              <RoleBadge role={member.role} />
                              <StatusBadge status={member.status} />
                            </div>
                          </div>

                          <div className="mt-5 grid grid-cols-3 divide-x divide-slate-100 rounded-xl bg-slate-50 px-2 py-4 text-center">
                            <div>
                              <p className="text-lg font-bold text-slate-900">
                                {formatNumber(member.campaignsCreated)}
                              </p>
                              <p className="mt-1 text-[10px] font-medium text-slate-400">
                                Campaigns
                              </p>
                            </div>
                            <div>
                              <p className="text-lg font-bold text-slate-900">
                                {formatNumber(member.messagesSent)}
                              </p>
                              <p className="mt-1 text-[10px] font-medium text-slate-400">
                                Sent
                              </p>
                            </div>
                            <div>
                              <p className="text-lg font-bold text-slate-900">
                                {formatNumber(member.messagesFailed)}
                              </p>
                              <p className="mt-1 text-[10px] font-medium text-slate-400">
                                Failed
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                            <div className="flex items-center gap-1.5 text-xs text-slate-400">
                              <Clock3 size={13} />
                              <span>Joined {formatDay(member.createdAt)}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => openProfile(member)}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 transition hover:gap-2.5"
                            >
                              {isSuper ? "View" : "Manage"}
                              <ArrowRight size={14} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full min-w-[860px] text-left">
                      <thead className="bg-slate-50">
                        <tr className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          <th className="px-5 py-4">Member</th>
                          <th className="px-5 py-4">Role</th>
                          <th className="px-5 py-4">Status</th>
                          <th className="px-5 py-4">Campaigns</th>
                          <th className="px-5 py-4">Messages sent</th>
                          <th className="px-5 py-4">Joined</th>
                          <th className="px-5 py-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredMembers.map((member) => (
                          <tr
                            key={member.id}
                            className="transition hover:bg-slate-50/70"
                          >
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <Avatar member={member} size="sm" />
                                <div>
                                  <p className="text-sm font-bold text-slate-800">
                                    {member.name}
                                    {member.id === me?.id && (
                                      <span className="ml-2 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
                                        You
                                      </span>
                                    )}
                                  </p>
                                  <p className="mt-0.5 text-xs text-slate-400">
                                    {member.email}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <RoleBadge role={member.role} />
                            </td>
                            <td className="px-5 py-4">
                              <StatusBadge status={member.status} />
                            </td>
                            <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                              {formatNumber(member.campaignsCreated)}
                            </td>
                            <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                              {formatNumber(member.messagesSent)}
                            </td>
                            <td className="px-5 py-4 text-xs text-slate-500">
                              {formatDay(member.createdAt)}
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                type="button"
                                onClick={() => openProfile(member)}
                                className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                                aria-label={`Open ${member.name}`}
                              >
                                <ArrowUpRight size={17} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-5 sm:p-6">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Access roles
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    What each role can do. These rules are enforced by the
                    server.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                  <LockKeyhole size={14} />
                  Role-based access control
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                      <Crown size={21} />
                    </div>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                      {members.filter((m) => m.role === "SUPER_ADMIN").length}{" "}
                      member
                    </span>
                  </div>
                  <h4 className="mt-4 font-bold text-slate-900">Super Admin</h4>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Full access to every module, including adding and disabling
                    team members and resetting their passwords.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <ShieldCheck size={21} />
                    </div>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                      {members.filter((m) => m.role === "ADMIN").length} members
                    </span>
                  </div>
                  <h4 className="mt-4 font-bold text-slate-900">Admin</h4>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Creates and runs campaigns, manages contacts and templates,
                    and reads reports. Cannot manage the team.
                  </p>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
                <table className="w-full text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="px-5 py-3.5">Capability</th>
                      <th className="px-5 py-3.5 text-center">Super Admin</th>
                      <th className="px-5 py-3.5 text-center">Admin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {PERMISSIONS.map((item) => (
                      <tr key={item.label}>
                        <td className="px-5 py-3.5 text-sm text-slate-700">
                          {item.label}
                        </td>
                        {[item.superAdmin, item.admin].map((allowed, index) => (
                          <td key={index} className="px-5 py-3.5 text-center">
                            {allowed ? (
                              <CheckCircle2
                                size={18}
                                className="mx-auto text-emerald-500"
                              />
                            ) : (
                              <X size={18} className="mx-auto text-slate-300" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Bottom widgets */}
        <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
          <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                    <Crown size={17} />
                  </div>
                  <h2 className="font-bold text-slate-900">Most active</h2>
                </div>
                <p className="text-xs text-slate-400">
                  Ranked by campaigns created
                </p>
              </div>
              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-500">
                All time
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {mostActive.length === 0 && (
                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                  No campaigns have been created yet.
                </p>
              )}

              {mostActive.map((member, index) => (
                <div key={member.id} className="flex items-center gap-3">
                  <span className="w-4 text-xs font-bold text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Avatar member={member} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {member.name}
                      </p>
                      <p className="shrink-0 text-xs font-bold text-slate-700">
                        {formatNumber(member.campaignsCreated)} campaigns
                      </p>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"
                        style={{
                          width: `${(member.campaignsCreated / maxCampaigns) * 100}%`,
                        }}
                      />
                    </div>
                    <p className="mt-1.5 text-[10px] text-slate-400">
                      {formatNumber(member.messagesSent)} messages sent
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900">Recent campaigns</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Latest campaign activity from the team
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Activity size={18} />
              </div>
            </div>

            <div className="mt-5 space-y-0">
              {recent.length === 0 && (
                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                  No campaigns yet.
                </p>
              )}

              {recent.map((campaign, index) => (
                <div key={campaign.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <MessageCircle size={16} />
                    </div>
                    {index !== recent.length - 1 && (
                      <div className="my-1 w-px flex-1 bg-slate-100" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1 pb-5">
                    <p className="text-sm leading-5 text-slate-600">
                      <span className="font-bold text-slate-900">
                        {campaign.createdBy?.name ?? "Someone"}
                      </span>{" "}
                      created{" "}
                      <Link
                        href={`/admin/campaigns/${campaign.id}`}
                        className="font-semibold text-blue-600 hover:text-blue-800"
                      >
                        {campaign.campaignName}
                      </Link>
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <CampaignStatusBadge status={campaign.status} />
                      <span className="text-xs text-slate-400">
                        {formatDateTime(campaign.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <p className="pb-3 text-center text-xs text-slate-400">
          Aarya Loans Solution · Team Management
        </p>
      </div>

      {/* Add admin modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !busy)
              setShowAdd(false);
          }}
        >
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[24px] bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-100 p-6">
              <div className="flex gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <UserPlus size={21} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {created ? "Admin created" : "Add admin"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {created
                      ? "Share these login details securely."
                      : "Create an account that can run campaigns."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            {created ? (
              <div className="space-y-4 p-6">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <p className="text-sm font-bold text-emerald-900">
                    {created.name} can now sign in.
                  </p>
                  <dl className="mt-3 space-y-2 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-emerald-800/70">Email</dt>
                      <dd className="break-all font-semibold text-emerald-950">
                        {created.email}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-emerald-800/70">Password</dt>
                      <dd className="break-all font-mono text-xs font-semibold text-emerald-950">
                        {created.password}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 p-3.5">
                  <AlertCircle
                    size={17}
                    className="mt-0.5 shrink-0 text-amber-700"
                  />
                  <p className="text-xs leading-5 text-amber-900">
                    No email is sent, and this password is not shown again. Copy
                    it now and send it to the admin privately. You can set a new
                    password later from their profile.
                  </p>
                </div>

                <div className="flex flex-wrap justify-end gap-2.5 pt-2">
                  <CopyButton
                    value={`Email: ${created.email}\nPassword: ${created.password}`}
                    label="Copy login details"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdd(false)}
                    className="h-10 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  createAdmin();
                }}
                className="space-y-4 p-6"
              >
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    Full name
                  </label>
                  <input
                    value={addName}
                    onChange={(event) => setAddName(event.target.value)}
                    placeholder="Enter the admin's name"
                    maxLength={150}
                    required
                    className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    Work email
                  </label>
                  <input
                    type="email"
                    value={addEmail}
                    onChange={(event) => setAddEmail(event.target.value)}
                    placeholder="admin@company.com"
                    required
                    className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setAddPassword(generatePassword());
                        setShowAddPassword(true);
                      }}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                    >
                      Generate strong password
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showAddPassword ? "text" : "password"}
                      value={addPassword}
                      onChange={(event) => setAddPassword(event.target.value)}
                      autoComplete="new-password"
                      className="h-11 w-full rounded-xl border border-slate-200 pl-3.5 pr-11 font-mono text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowAddPassword((value) => !value)}
                      aria-label={
                        showAddPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:text-slate-700"
                    >
                      {showAddPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-400">
                    At least 12 characters.
                  </p>
                </div>

                <div className="flex gap-2.5 rounded-xl bg-blue-50 p-3.5">
                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <p className="text-xs leading-5 text-blue-900">
                    New accounts get the <strong>Admin</strong> role: they can
                    create and run campaigns, but cannot manage the team.
                  </p>
                </div>

                {modalError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700"
                  >
                    {modalError}
                  </div>
                )}

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAdd(false)}
                    className="h-11 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                  >
                    {busy ? (
                      <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                      <UserPlus size={16} />
                    )}
                    Create admin
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Member drawer */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]">
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            onClick={() => setSelectedId(null)}
            aria-label="Close profile"
          />
          <aside className="relative z-10 flex h-full w-full max-w-[480px] flex-col overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Team member
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  Member details
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-col items-center rounded-2xl bg-gradient-to-b from-slate-50 to-white p-6 text-center">
                <Avatar member={selectedMember} size="lg" />
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  {selectedMember.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedMember.email}
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  <RoleBadge role={selectedMember.role} />
                  <StatusBadge status={selectedMember.status} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  {
                    label: "Campaigns",
                    value: selectedMember.campaignsCreated,
                  },
                  {
                    label: "Messages sent",
                    value: selectedMember.messagesSent,
                  },
                  { label: "Failed", value: selectedMember.messagesFailed },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center"
                  >
                    <p className="text-lg font-bold text-slate-900">
                      {formatNumber(item.value)}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                    <Mail size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] text-slate-400">Email address</p>
                    <p className="mt-0.5 break-all text-sm font-semibold text-slate-800">
                      {selectedMember.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                    <CalendarDays size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Joined on</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">
                      {formatDay(selectedMember.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              {selectedMember.role === "SUPER_ADMIN" ? (
                <div className="mt-6 rounded-xl border border-violet-100 bg-violet-50 p-4">
                  <p className="text-sm font-bold text-violet-900">
                    Super Admin account
                  </p>
                  <p className="mt-1 text-xs leading-5 text-violet-900/80">
                    This account has full access and cannot be changed or
                    disabled from this page.
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Name</h4>
                    <div className="mt-2 flex gap-2">
                      <input
                        value={editName}
                        onChange={(event) => setEditName(event.target.value)}
                        maxLength={150}
                        className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                      />
                      <button
                        type="button"
                        onClick={saveName}
                        disabled={
                          busy || editName.trim() === selectedMember.name
                        }
                        className="h-10 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
                      >
                        Save
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Reset password
                    </h4>
                    <div className="mt-2 flex gap-2">
                      <div className="relative min-w-0 flex-1">
                        <input
                          type={showNewPassword ? "text" : "password"}
                          value={newPassword}
                          onChange={(event) =>
                            setNewPassword(event.target.value)
                          }
                          autoComplete="new-password"
                          placeholder="New password (12+ characters)"
                          className="h-10 w-full rounded-xl border border-slate-200 pl-3 pr-10 font-mono text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword((value) => !value)}
                          aria-label={
                            showNewPassword ? "Hide password" : "Show password"
                          }
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:text-slate-700"
                        >
                          {showNewPassword ? (
                            <EyeOff size={15} />
                          ) : (
                            <Eye size={15} />
                          )}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setNewPassword(generatePassword());
                          setShowNewPassword(true);
                        }}
                        className="h-10 shrink-0 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Generate
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={resetPassword}
                      disabled={busy || newPassword.length === 0}
                      className="mt-2 inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
                    >
                      <LockKeyhole size={14} />
                      Set new password
                    </button>

                    {passwordSet && (
                      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-emerald-900">
                            Password updated
                          </p>
                          <p className="mt-1 break-all font-mono text-[11px] text-emerald-900/80">
                            {passwordSet}
                          </p>
                        </div>
                        <CopyButton value={passwordSet} />
                      </div>
                    )}

                    <p className="mt-2 text-[11px] leading-4 text-slate-400">
                      Share the new password privately. The admin&apos;s current
                      session stays valid until it expires.
                    </p>
                  </div>

                  {drawerError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700"
                    >
                      {drawerError}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setStatus(
                        selectedMember,
                        selectedMember.status === "ACTIVE"
                          ? "DISABLED"
                          : "ACTIVE",
                      )
                    }
                    disabled={busy}
                    className={`flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold disabled:opacity-60 ${
                      selectedMember.status === "DISABLED"
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-rose-50 text-rose-700 hover:bg-rose-100"
                    }`}
                  >
                    {selectedMember.status === "DISABLED" ? (
                      <UserCheck size={17} />
                    ) : (
                      <UserX size={17} />
                    )}
                    {selectedMember.status === "DISABLED"
                      ? "Enable admin"
                      : "Disable admin"}
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
