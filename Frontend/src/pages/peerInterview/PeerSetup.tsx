import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Search,
  UserCircle,
  Star,
  Clock,
  Calendar,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store";
import { getUserSkills } from "@/features/user/userAPI";
import {
  acceptRequest,
  declineRequest,
  findPeers,
  sendRequest,
} from "@/features/peerInterview/interviewRequestsSlice";
type Peer = {
  id: string;
  name: string;
  avatar?: string;
  skills: string[];
  rating: number;
  availability: string;
  experience: string;
};

const PeerSetup = () => {
  const [selectedSkillId, setSelectedSkillId] = useState<string>("");
  const [skillName, setSkillName] = useState<string>("");
  const [userSkills, setUserSkills] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState<string | null>(
    null
  );

  const dispatch = useAppDispatch();

  const { userId } = useSelector((state: RootState) => state.users);
  const { Peers, isLoading, role, sentRequests, receivedRequests } =
    useSelector((state: RootState) => state.interviewRequests);

  console.log(Peers);
  useEffect(() => {
    const fetch = async () => {
      try {
        if (!userId) return;
        const res = await getUserSkills(userId);
        setUserSkills(res.skills);
        console.log(res);
      } catch (error) {
        console.log(error);
      }
    };

    fetch();
  }, [userId]);

  useEffect(() => {
    const fetchPeer = () => {
      if (!selectedSkillId || !userId) return;
      dispatch(findPeers({ userId, skillId: selectedSkillId }));
    };
    fetchPeer();
  }, [dispatch, selectedSkillId, userId]);
  // Mock data for peer matching
  const peers: Peer[] = [
    {
      id: "1",
      name: "Alex Johnson",
      avatar: "/placeholder.svg?height=40&width=40",
      skills: ["React", "TypeScript", "Node.js"],
      rating: 4.8,
      availability: "Today",
      experience: "5 years",
    },
    {
      id: "2",
      name: "Sam Rivera",
      avatar: "/placeholder.svg?height=40&width=40",
      skills: ["React", "JavaScript", "CSS", "UI Design"],
      rating: 4.5,
      availability: "Tomorrow",
      experience: "3 years",
    },
    {
      id: "3",
      name: "Taylor Kim",
      avatar: "/placeholder.svg?height=40&width=40",
      skills: ["TypeScript", "Next.js", "TailwindCSS"],
      rating: 4.9,
      availability: "This Week",
      experience: "4 years",
    },
    {
      id: "4",
      name: "Jordan Patel",
      avatar: "/placeholder.svg?height=40&width=40",
      skills: ["React", "Redux", "GraphQL"],
      rating: 4.7,
      availability: "Today",
      experience: "6 years",
    },
  ];

  const skillOptions = [
    "React",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Next.js",
    "CSS",
    "TailwindCSS",
    "UI Design",
    "Redux",
    "GraphQL",
  ];

  const toggleSkill = (skillName: string, skillId: string) => {
    setSelectedSkillId(skillId);
    setSkillName(skillName);
  };

  const filteredPeers = Peers?.filter((peer) => {
    // Filter by search query
    if (
      searchQuery &&
      !peer?.username.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // Filter by selected skills
    if (
      skillName &&
      peer.skill?.name?.toLowerCase() !== skillName.toLowerCase()
    ) {
      return false;
    }

    // // Filter by availability
    // if (availabilityFilter && peer.availability !== availabilityFilter) {
    //   return false;
    // }

    return true;
  });

  const handleInvite = (
    userId: string,
    peerId: string,
    selectedSkillId: string
  ) => {
    dispatch(
      sendRequest({ from: userId, to: peerId, skillId: selectedSkillId })
    );
  };

  console.log(sentRequests);

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6">
        <div className="container max-w-6xl mx-auto ">
          <Link
            to="/dashboard/peer-setup"
            className="flex items-center text-sm mb-8 font-semibold text-blue-500 hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>

          <h1 className="text-3xl font-bold mb-6">Find Peer</h1>

          <Tabs
            defaultValue={role === "interviewee" ? "find" : "requests"}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-3">
              {role === "interviewee" && (
                <TabsTrigger value="find">Find Peers</TabsTrigger>
              )}

              <TabsTrigger value="requests">Requests</TabsTrigger>

              <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            </TabsList>
            {role === "interviewee" && (
              <TabsContent value="find" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Select Your Skills</CardTitle>
                    <CardDescription>
                      Choose the skills you want to practice during the
                      interview
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* <div className="flex flex-wrap gap-2 mb-4">
                    {selectedSkills?.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => toggleSkill(skill)}
                      >
                        {skill} ✕
                      </Badge>
                    ))}
                    {selectedSkills.length === 0 && (
                      <span className="text-sm text-muted-foreground">
                        No skills selected
                      </span>
                    )}
                  </div> */}

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                      {userSkills.map((skill) => (
                        <div
                          key={skill?.skillId}
                          className="flex items-center space-x-2"
                        >
                          <Checkbox
                            id={`skill-${skill?.skillId}`}
                            checked={selectedSkillId.includes(skill?.skillId)}
                            onCheckedChange={() =>
                              toggleSkill(skill?.skillName, skill?.skillId)
                            }
                          />
                          <Label
                            htmlFor={`skill-${skill?.skillId}`}
                            className="text-sm cursor-pointer"
                          >
                            {skill?.skillName}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search peers by name..."
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>

                  <Select onValueChange={setAvailabilityFilter}>
                    <SelectTrigger className="w-full md:w-[180px]">
                      <div className="flex items-center">
                        <Calendar className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Availability" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Today">Today</SelectItem>
                      <SelectItem value="Tomorrow">Tomorrow</SelectItem>
                      <SelectItem value="This Week">This Week</SelectItem>
                      <SelectItem value={null}>Any Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  {filteredPeers.length > 0 ? (
                    filteredPeers.map((peer) => (
                      <Card key={peer.id}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-4">
                              <Avatar>
                                <AvatarImage
                                  src={peer.profileImage}
                                  alt={peer.username}
                                />
                                <AvatarFallback>
                                  {peer.username.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h3 className="font-medium">{peer.username}</h3>
                                <div className="flex items-center text-sm text-muted-foreground">
                                  <Star className="h-3 w-3 fill-primary text-primary mr-1" />
                                  <span>{peer.skill?.level}</span>
                                  <span className="mx-2">•</span>
                                  <span>{peer.skill?.name}</span>
                                  <span className="mx-2">•</span>
                                  <span>{peer.skill?.score}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center">
                              {/* <Badge variant="outline" className="mr-2">
                              <Clock className="h-3 w-3 mr-1" />
                              {peer.availability}
                            </Badge> */}
                              <Button
                                size="sm"
                                onClick={() =>
                                  handleInvite(
                                    userId,
                                    peer?.id,
                                    selectedSkillId
                                  )
                                }
                              >
                                Invite
                              </Button>
                            </div>
                          </div>
                          <div className="mt-4">
                            <div className="flex flex-wrap gap-2">
                              {peer?.otherSkills?.map((skill) => (
                                <Badge key={skill.id} variant="secondary">
                                  {skill.name}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <UserCircle className="h-12 w-12 mx-auto text-muted-foreground" />
                      <h3 className="mt-4 text-lg font-medium">
                        No matching peers found
                      </h3>
                      <p className="text-muted-foreground mt-2">
                        Try adjusting your filters or selecting different skills
                      </p>
                    </div>
                  )}
                </div>
              </TabsContent>
            )}

            {role && (
              <TabsContent value="requests" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Interview Requests</CardTitle>
                    <CardDescription>
                      Manage your incoming and outgoing interview requests
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs
                      defaultValue={
                        role === "interviewer" ? "incoming" : "outgoing"
                      }
                    >
                      <TabsList className="w-full">
                        {role === "interviewee" ? (
                          <TabsTrigger value="outgoing" className="flex-1">
                            Outgoing (1)
                          </TabsTrigger>
                        ) : (
                          <TabsTrigger value="incoming" className="flex-1">
                            Incoming (2)
                          </TabsTrigger>
                        )}
                      </TabsList>
                      {role === "interviewer" && (
                        <TabsContent
                          value="incoming"
                          className="mt-4 space-y-4"
                        >
                          {receivedRequests.map((req) => (
                            <Card key={req.from}>
                              <CardContent className="p-4">
                                <div className="flex items-start justify-between">
                                  <div className="flex items-center space-x-4">
                                    <Avatar>
                                      <AvatarImage src="/placeholder.svg" />
                                      <AvatarFallback>
                                        {req.from.charAt(0)}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <h3 className="font-medium">
                                        {req.from}
                                      </h3>
                                      <p className="text-sm text-muted-foreground">
                                        Requested interview on skill{" "}
                                        {req.skillId}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex space-x-2">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() =>
                                        dispatch(
                                          declineRequest({
                                            from: req.from,
                                            to: userId,
                                            skillId: req.skillId,
                                          })
                                        )
                                      }
                                    >
                                      Decline
                                    </Button>
                                    <Button
                                      size="sm"
                                      onClick={() => {
                                        const sessionId = `${req.from}-${req.to}-${req.skillId}`;
                                        dispatch(
                                          acceptRequest({
                                            from: req.from,
                                            to: userId,
                                            skillId: req.skillId,
                                            sessionId,
                                          })
                                        );
                                      }}
                                    >
                                      Accept
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </TabsContent>
                      )}
                      {role === "interviewee" && (
                        <TabsContent
                          value="outgoing"
                          className="mt-4 space-y-4"
                        >
                          {sentRequests.map((req) => (
                            <Card key={req.to}>
                              <CardContent className="p-4">
                                <div className="flex items-start justify-between">
                                  <div className="flex items-center space-x-4">
                                    <Avatar>
                                      <AvatarImage src="/placeholder.svg" />
                                      <AvatarFallback>
                                        {req.to.charAt(0)}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <h3 className="font-medium">{req.to}</h3>
                                      <p className="text-sm text-muted-foreground">
                                        You requested interview on skill{" "}
                                        {req.skillId}
                                      </p>
                                    </div>
                                  </div>
                                  <div>
                                    <Badge variant="outline">
                                      {req.status}
                                    </Badge>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </TabsContent>
                      )}
                    </Tabs>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            <TabsContent value="scheduled" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Scheduled Interviews</CardTitle>
                  <CardDescription>
                    Your upcoming peer interview sessions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage
                              src="/placeholder.svg?height=40&width=40"
                              alt="Morgan Smith"
                            />
                            <AvatarFallback>MS</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-medium">Morgan Smith</h3>
                            <p className="text-sm text-muted-foreground">
                              React, TypeScript interview
                            </p>
                            <div className="flex items-center text-xs text-muted-foreground mt-1">
                              <Calendar className="h-3 w-3 mr-1" />
                              Today at 4:00 PM (in 2 hours)
                            </div>
                          </div>
                        </div>
                        <Button size="sm">Join</Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage
                              src="/placeholder.svg?height=40&width=40"
                              alt="Jamie Lee"
                            />
                            <AvatarFallback>JL</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-medium">Jamie Lee</h3>
                            <p className="text-sm text-muted-foreground">
                              Next.js, TailwindCSS interview
                            </p>
                            <div className="flex items-center text-xs text-muted-foreground mt-1">
                              <Calendar className="h-3 w-3 mr-1" />
                              Tomorrow at 10:00 AM
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            Reschedule
                          </Button>
                          <Button variant="outline" size="sm">
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default PeerSetup;
