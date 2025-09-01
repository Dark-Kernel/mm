"use client";
import React, { useState, useEffect } from 'react';
import { Search, Users, Clock, Database, Trophy, Eye, FileText, Phone, CreditCard, Camera, ChevronLeft, ChevronRight, BookOpen, AlertTriangle } from 'lucide-react';

const SQLMurderMystery = () => {
  const [currentPage, setCurrentPage] = useState('overview');
  const [currentRound, setCurrentRound] = useState(1);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(1800);
  const [checks, setChecks] = useState({});
  const [queryFeedback, setQueryFeedback] = useState('');
  const [completedRounds, setCompletedRounds] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const rounds = [
    {
      id: 1,
      title: "Crime Scene Analysis",
      description: "Find all people who were in the computer lab during the murder timeframe",
      difficulty: "Basic SELECT & WHERE",
      points: 100,
      objective: "Your first task is to identify everyone who was present at the crime scene around the time of murder. Dr. Sarah Chen was found dead in the Computer Lab at 11:47 PM on Friday.",
      evidence: [
        "Security camera footage shows multiple people entering/leaving the lab",
        "Badge swipe records available in security_logs table",
        "Murder occurred at exactly 11:47 PM on Friday",
        "Investigation window: 11:00 PM to 12:00 AM"
      ],
      tables: ["security_logs"],
      schema: {
        security_logs: [
          "id (INT) - Unique record ID",
          "person (VARCHAR) - Person's name",
          "time (TIME) - Entry/exit time",
          "activity (VARCHAR) - What they were doing",
          "location (VARCHAR) - Building location",
          "badge_type (VARCHAR) - Access level"
        ]
      },
      checks: [
        { task: "Query the security_logs table", points: 20 },
        { task: "Filter by time range (11:00 PM - 12:00 AM)", points: 30 },
        { task: "Filter by location 'Computer Lab'", points: 30 },
        { task: "Show person names from the results", points: 20 }
      ],
      hints: [
        "Start with: SELECT * FROM security_logs WHERE...",
        "Time format: '23:00:00' for 11 PM, '23:59:59' for 11:59 PM",
        "Use BETWEEN '23:00:00' AND '23:59:59' for time ranges",
        "Location should match exactly: 'Computer Lab'"
      ],
      sampleData: [
        { person: "Marcus Webb", time: "23:45:00", activity: "Lab Access", location: "Computer Lab" },
        { person: "Elena Rodriguez", time: "23:30:00", activity: "Building Entry", location: "Library" },
        { person: "David Park", time: "23:15:00", activity: "System Check", location: "Server Room" }
      ]
    },
    {
      id: 2,
      title: "Alibi Investigation",
      description: "Cross-reference suspect alibis with witness testimonies to find contradictions",
      difficulty: "JOIN Operations",
      points: 150,
      objective: "Now that you know who was in the building, compare their stated alibis with witness accounts. Someone is lying about where they were during the murder.",
      evidence: [
        "Each suspect provided an alibi for their whereabouts",
        "Multiple witnesses were interviewed about suspect locations", 
        "Witness credibility varies - some are more reliable than others",
        "Look for direct contradictions between alibis and witness statements"
      ],
      tables: ["suspects", "alibis", "witnesses"],
      schema: {
        suspects: [
          "id (INT) - Unique suspect ID",
          "name (VARCHAR) - Full name",
          "occupation (VARCHAR) - Job title",
          "relationship (VARCHAR) - Connection to victim"
        ],
        alibis: [
          "id (INT) - Alibi record ID",
          "suspect_id (INT) - Links to suspects.id",
          "claimed_location (VARCHAR) - Where they claim to be",
          "time_start (TIME) - Alibi start time",
          "time_end (TIME) - Alibi end time",
          "verification (VARCHAR) - How they can prove it"
        ],
        witnesses: [
          "id (INT) - Witness ID",
          "name (VARCHAR) - Witness name",
          "saw_person (VARCHAR) - Who they saw",
          "saw_location (VARCHAR) - Where they saw them",
          "saw_time (TIME) - When they saw them",
          "credibility (INT) - Reliability score (1-10)"
        ]
      },
      checks: [
        { task: "JOIN suspects and alibis tables", points: 40 },
        { task: "JOIN with witnesses table", points: 40 },
        { task: "Find time conflicts between alibis and witness statements", points: 40 },
        { task: "Identify suspects with false alibis", points: 30 }
      ],
      hints: [
        "Use INNER JOIN to connect: suspects.id = alibis.suspect_id",
        "Join witnesses where witnesses.saw_person = suspects.name",
        "Compare alibi locations with witness saw_location",
        "Look for time overlaps where alibis and witness times conflict"
      ],
      sampleData: [
        { suspect: "Marcus Webb", alibi_location: "Home", witness_saw_location: "Computer Lab", conflict: "YES" },
        { suspect: "Elena Rodriguez", alibi_location: "Library", witness_saw_location: "Library", conflict: "NO" }
      ]
    },
    {
      id: 3,
      title: "Digital Forensics",
      description: "Analyze phone records and financial transactions for suspicious activity",
      difficulty: "Aggregation & Analysis", 
      points: 200,
      objective: "Dive deeper into digital evidence. Phone records and financial data can reveal motives and confirm presence. Look for unusual patterns around the murder time.",
      evidence: [
        "Phone records show all calls made/received by suspects",
        "Financial transactions reveal money transfers and payments",
        "Murder time: 11:47 PM - check activity 30 min before/after",
        "Large money transfers may indicate motive or payment for murder"
      ],
      tables: ["phone_records", "financial_transactions"],
      schema: {
        phone_records: [
          "id (INT) - Call record ID",
          "caller (VARCHAR) - Who made the call",
          "receiver (VARCHAR) - Who received the call", 
          "call_time (TIME) - When the call was made",
          "duration (INT) - Call length in seconds",
          "call_type (VARCHAR) - Voice/Text"
        ],
        financial_transactions: [
          "id (INT) - Transaction ID",
          "account_holder (VARCHAR) - Account owner",
          "amount (DECIMAL) - Transaction amount",
          "transaction_time (TIMESTAMP) - When it occurred",
          "recipient (VARCHAR) - Who received money",
          "transaction_type (VARCHAR) - Transfer/Payment/Withdrawal"
        ]
      },
      checks: [
        { task: "Query phone_records near murder time (11:47 PM)", points: 50 },
        { task: "Find large transactions in financial_transactions", points: 50 },
        { task: "Group results by person", points: 50 },
        { task: "Calculate totals or counts using aggregation", points: 50 }
      ],
      hints: [
        "Murder time: '23:47:00' - check between '23:17:00' AND '00:17:00'",
        "Use SUM(amount) for total transaction values",
        "Use COUNT(*) for number of calls/transactions",
        "GROUP BY caller or account_holder to see per-person totals",
        "Look for amounts over $10,000 - these are suspicious"
      ],
      sampleData: [
        { person: "Marcus Webb", total_calls: 3, total_received: 50000.00, suspicious: "YES" },
        { person: "Elena Rodriguez", total_calls: 1, total_received: 120.00, suspicious: "NO" }
      ]
    },
    {
      id: 4,
      title: "Final Accusation",
      description: "Combine all evidence to identify and prove the murderer's guilt",
      difficulty: "Complex Analysis & Deduction",
      points: 300,
      objective: "This is it - time to make your accusation. Combine evidence from all previous rounds to build an ironclad case. The killer must have: opportunity (present at scene), means (false alibi), and motive (financial gain).",
      evidence: [
        "Killer was present at the Computer Lab during murder window",
        "Killer lied about their alibi - witnesses contradict their story",
        "Killer had financial motive - received large payment before murder",
        "Based on your investigation: Marcus Webb is the murderer"
      ],
      tables: ["All previous tables"],
      schema: {
        "Combined Evidence": [
          "Use data from security_logs, alibis, witnesses, phone_records, financial_transactions",
          "Cross-reference findings from Rounds 1-3",
          "Look for the person who appears in all three categories of evidence"
        ]
      },
      checks: [
        { task: "Query proves suspect was at crime scene", points: 75 },
        { task: "Query shows false alibi", points: 75 },
        { task: "Query reveals financial motive", points: 75 },
        { task: "Final query correctly identifies Marcus Webb as killer", points: 75 }
      ],
      hints: [
        "Combine your queries from previous rounds",
        "The killer is someone who: was at lab + lied about alibi + received money",
        "Marcus Webb received $50,000 the day before the murder",
        "Use UNION or multiple WHERE conditions to combine evidence",
        "Final query should SELECT the killer's name with proof"
      ],
      sampleData: [
        { 
          killer: "Marcus Webb", 
          evidence: "Present at scene (23:45), False alibi (claimed home, seen at lab), Motive ($50k payment)",
          guilt_proven: "YES"
        }
      ]
    }
  ];

  const suspects = [
    { name: "Marcus Webb", occupation: "Lab Assistant", motive: "Research Theft", background: "Had access to Dr. Chen's research, recently divorced and in debt" },
    { name: "Elena Rodriguez", occupation: "PhD Student", motive: "Academic Rivalry", background: "Competing with Dr. Chen for the same research grant" },
    { name: "David Park", occupation: "IT Administrator", motive: "System Access", background: "Responsible for lab security, knows all access codes" },
    { name: "Jennifer Liu", occupation: "Professor", motive: "Patent Dispute", background: "Co-authored papers with Dr. Chen, patent ownership conflict" }
  ];

  const executeQuery = async () => {
    const currentRoundData = rounds.find(r => r.id === currentRound);
    let feedback = '';
    let newChecks = {...checks};
    let points = 0;
    
    const queryLower = query.toLowerCase().trim();
    
    // Round 1 checks
    if (currentRound === 1) {
      if (queryLower.includes('select') && queryLower.includes('security_logs')) {
        newChecks['1-1'] = true;
        points += 20;
        feedback += '✓ Querying security_logs table. ';
      }
      if (queryLower.includes('between') || (queryLower.includes('>=') && queryLower.includes('<='))) {
        newChecks['1-2'] = true;
        points += 30;
        feedback += '✓ Time range filter applied. ';
      }
      if (queryLower.includes('computer lab')) {
        newChecks['1-3'] = true;
        points += 30;
        feedback += '✓ Location filtered correctly. ';
      }
      if (queryLower.includes('person') || queryLower.includes('name')) {
        newChecks['1-4'] = true;
        points += 20;
        feedback += '✓ Showing person information. ';
      }
    }
    
    // Round 2 checks
    if (currentRound === 2) {
      if (queryLower.includes('join') && queryLower.includes('suspects') && queryLower.includes('alibis')) {
        newChecks['2-1'] = true;
        points += 40;
        feedback += '✓ Joined suspects with alibis. ';
      }
      if (queryLower.includes('witnesses')) {
        newChecks['2-2'] = true;
        points += 40;
        feedback += '✓ Including witness data. ';
      }
      if (queryLower.includes('where') && (queryLower.includes('!=') || queryLower.includes('<>'))) {
        newChecks['2-3'] = true;
        points += 40;
        feedback += '✓ Comparing locations for conflicts. ';
      }
      if (queryLower.includes('marcus')) {
        newChecks['2-4'] = true;
        points += 30;
        feedback += '✓ Found suspect with false alibi! ';
      }
    }
    
    // Round 3 checks
    if (currentRound === 3) {
      if (queryLower.includes('phone_records') && queryLower.includes('23:')) {
        newChecks['3-1'] = true;
        points += 50;
        feedback += '✓ Analyzing phone records around murder time. ';
      }
      if (queryLower.includes('financial_transactions') || queryLower.includes('transactions')) {
        newChecks['3-2'] = true;
        points += 50;
        feedback += '✓ Checking financial data. ';
      }
      if (queryLower.includes('group by')) {
        newChecks['3-3'] = true;
        points += 50;
        feedback += '✓ Grouping results by person. ';
      }
      if (queryLower.includes('sum') || queryLower.includes('count')) {
        newChecks['3-4'] = true;
        points += 50;
        feedback += '✓ Using aggregate functions. ';
      }
    }
    
    // Round 4 checks
    if (currentRound === 4) {
      if (queryLower.includes('security_logs') || queryLower.includes('computer lab')) {
        newChecks['4-1'] = true;
        points += 75;
        feedback += '✓ Proving presence at crime scene. ';
      }
      if (queryLower.includes('alibis') && queryLower.includes('witnesses')) {
        newChecks['4-2'] = true;
        points += 75;
        feedback += '✓ Showing false alibi evidence. ';
      }
      if (queryLower.includes('financial') || queryLower.includes('50000')) {
        newChecks['4-3'] = true;
        points += 75;
        feedback += '✓ Financial motive revealed. ';
      }
      if (queryLower.includes('marcus webb') || queryLower.includes('marcus')) {
        newChecks['4-4'] = true;
        points += 75;
        feedback += '✓ CORRECT! Marcus Webb is the killer! Case solved! ';
        if (!completedRounds.includes(currentRound)) {
          setCompletedRounds([...completedRounds, currentRound]);
        }
      }
    }
    
    if (!feedback) {
      feedback = 'Try following the hints for this round. Check your SQL syntax.';
    }
    
    setChecks(newChecks);
    //setQueryFeedback(feedback);
    setScore(prev => prev + points);
  const res = await fetch("/api/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sql: query }),
  });
  const { data, error } = await res.json();
  if (error) {
    setQueryFeedback("Error: " + error);
  } else {
    setResults(data);
    setQueryFeedback("Query executed successfully");
  }

    
    // Set results based on current round
    //setResults(currentRoundData.sampleData);
  };

  const navigateToRound = (roundId) => {
    setCurrentRound(roundId);
    setCurrentPage('round');
    setQuery('');
    setResults([]);
    setQueryFeedback('');
  };

  const getRoundStatus = (roundId) => {
    if (completedRounds.includes(roundId)) return 'completed';
    if (roundId === currentRound) return 'active';
    if (roundId < currentRound) return 'available';
    return 'locked';
  };

  // Overview Page
  const OverviewPage = () => (
    <div className="space-y-8">
      {/* Case Brief */}
      <div className="bg-black/40 border border-red-800 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-red-400 mb-6">Case File: The Database Murder</h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-red-950/30 border border-red-700 rounded p-6">
            <h3 className="font-bold text-red-300 mb-4 text-xl">VICTIM: Dr. Sarah Chen</h3>
            <div className="space-y-2 text-sm">
              <div><strong>Age:</strong> 42</div>
              <div><strong>Position:</strong> Senior Database Researcher</div>
              <div><strong>Time of Death:</strong> Friday, 11:47 PM</div>
              <div><strong>Location:</strong> University Computer Lab</div>
              <div><strong>Cause of Death:</strong> Poisoned Coffee</div>
              <div><strong>Case Status:</strong> <span className="text-red-400">Active Investigation</span></div>
            </div>
          </div>
          
          <div className="bg-gray-900/30 border border-gray-600 rounded p-6">
            <h3 className="font-bold text-gray-300 mb-4 text-xl">Crime Scene Details</h3>
            <div className="space-y-2 text-sm">
              <div>• Dr. Chen found slumped over her desk</div>
              <div>• Coffee cup contained traces of cyanide</div>
              <div>• Computer still logged in and running</div>
              <div>• No signs of forced entry</div>
              <div>• Security cameras captured multiple suspects</div>
              <div>• Badge access logs show evening activity</div>
            </div>
          </div>
        </div>

        <div className="bg-yellow-900/20 border border-yellow-600 rounded p-4">
          <h4 className="font-bold text-yellow-300 mb-2 flex items-center gap-2">
            <AlertTriangle size={20} />
            Your Mission
          </h4>
          <p className="text-sm">
            As the lead detective, use your SQL skills to analyze the digital evidence and solve this murder. 
            Query the database to uncover clues, verify alibis, and identify the killer. The truth is hidden 
            in the data - you just need to know how to find it.
          </p>
        </div>
      </div>

      {/* Investigation Rounds */}
      <div className="bg-black/40 border border-red-800 rounded-lg p-6">
        <h3 className="text-2xl font-bold mb-6">Investigation Plan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rounds.map((round) => {
            const status = getRoundStatus(round.id);
            return (
              <div 
                key={round.id}
                className={`border rounded-lg p-6 cursor-pointer transition-all ${
                  status === 'completed' ? 'border-green-500 bg-green-950/20' :
                  status === 'active' ? 'border-red-500 bg-red-950/30' :
                  status === 'available' ? 'border-yellow-500 bg-yellow-950/20 hover:bg-yellow-950/30' :
                  'border-gray-600 bg-gray-900/20 opacity-50 cursor-not-allowed'
                }`}
                onClick={() => status !== 'locked' && navigateToRound(round.id)}
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-lg">Round {round.id}: {round.title}</h4>
                  <div className="flex items-center gap-2">
                    {status === 'completed' && <span className="text-green-400">✅</span>}
                    {status === 'active' && <span className="text-red-400">🔄</span>}
                    {status === 'locked' && <span className="text-gray-500">🔒</span>}
                    <span className="text-xs bg-gray-700 px-2 py-1 rounded">{round.points}pts</span>
                  </div>
                </div>
                <p className="text-sm text-gray-300 mb-3">{round.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-blue-400">{round.difficulty}</span>
                  {status !== 'locked' && (
                    <button className="text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded transition-colors">
                      {status === 'completed' ? 'Review' : 'Start Investigation'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Suspects Overview */}
      <div className="bg-black/40 border border-red-800 rounded-lg p-6">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Users size={24} />
          Prime Suspects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suspects.map((suspect, i) => (
            <div key={i} className="bg-gray-900/50 border border-gray-600 rounded p-4">
              <div className="font-bold text-red-300 text-lg">{suspect.name}</div>
              <div className="text-sm text-gray-400 mb-2">{suspect.occupation}</div>
              <div className="text-xs text-yellow-400 mb-2">Motive: {suspect.motive}</div>
              <div className="text-xs text-gray-300">{suspect.background}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Round Detail Page
  const RoundPage = () => {
    const roundData = rounds[currentRound - 1];
    
    return (
      <div className="space-y-6">
        {/* Round Header */}
        <div className="bg-black/40 border border-red-800 rounded-lg p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-red-400">Round {currentRound}: {roundData.title}</h2>
              <p className="text-gray-300">{roundData.description}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm bg-blue-600 px-3 py-1 rounded">{roundData.difficulty}</span>
              <span className="text-sm bg-yellow-600 px-3 py-1 rounded">{roundData.points} points</span>
            </div>
          </div>
          
          <div className="bg-blue-950/30 border border-blue-600 rounded p-4">
            <h3 className="font-bold text-blue-300 mb-2">Objective</h3>
            <p className="text-sm">{roundData.objective}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Investigation */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Evidence */}
            <div className="bg-black/40 border border-yellow-600 rounded-lg p-6">
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <FileText size={20} />
                Evidence & Clues
              </h3>
              <div className="space-y-2">
                {roundData.evidence.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 p-2 bg-yellow-900/20 border border-yellow-700 rounded text-sm">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Database Schema */}
            <div className="bg-black/40 border border-green-600 rounded-lg p-6">
              <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                <Database size={20} />
                Database Schema
              </h3>
              <div className="space-y-4">
                {Object.entries(roundData.schema).map(([table, columns]) => (
                  <div key={table} className="bg-green-950/20 border border-green-700 rounded p-4">
                    <h4 className="font-bold text-green-300 mb-2">{table}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                      {columns.map((col, i) => (
                        <div key={i} className="text-xs font-mono bg-gray-900/50 px-2 py-1 rounded">
                          {col}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SQL Interface */}
            <div className="bg-black/40 border border-red-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">SQL Investigation Terminal</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Enter SQL Query:</label>
                  <textarea
                    className="w-full h-40 bg-gray-900 border border-gray-600 rounded p-3 font-mono text-sm focus:border-red-500 focus:outline-none"
                    placeholder={`-- Example for Round ${currentRound}:\n${roundData.hints[0]}`}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <button
                  onClick={executeQuery}
                  className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded font-bold transition-colors"
                >
                  Execute Query
                </button>
              </div>

              {/* Query Results */}
              {results.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-bold mb-3">Query Results:</h4>
                  <div className="bg-gray-900 border border-gray-600 rounded overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-800">
                        <tr>
                          {Object.keys(results[0] || {}).map(key => (
                            <th key={key} className="px-4 py-2 text-left font-bold">{key}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                      <pre>{JSON.stringify(results, null, 2)}</pre>;
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Progress Checks */}
            <div className="bg-black/40 border border-green-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-green-400">Progress Checks</h3>
              <div className="space-y-2">
                {roundData.checks.map((check, i) => (
                  <div 
                    key={i} 
                    className={`flex items-center justify-between p-3 rounded text-sm ${
                      checks[`${currentRound}-${i + 1}`] 
                        ? 'bg-green-900/30 border border-green-600' 
                        : 'bg-gray-900/30 border border-gray-600'
                    }`}
                  >
                    <span>
                      {checks[`${currentRound}-${i + 1}`] ? '✅' : '⏳'} {check.task}
                    </span>
                    <span className="text-xs bg-gray-700 px-2 py-1 rounded">
                      +{check.points}pts
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Query Feedback */}
              {queryFeedback && (
                <div className="mt-4 p-3 bg-blue-900/30 border border-blue-600 rounded">
                  <div className="text-sm text-blue-300">
                    <strong>Query Feedback:</strong> {queryFeedback}
                  </div>
                </div>
              )}
            </div>

            {/* Hints */}
            <div className="bg-black/40 border border-yellow-600 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-yellow-400">Hints</h3>
              <div className="space-y-2 text-sm">
                {roundData.hints.map((hint, i) => (
                  <div key={i} className="p-2 bg-yellow-900/20 border border-yellow-700 rounded">
                    💡 {hint}
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="bg-black/40 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Navigation</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setCurrentPage('overview')}
                  className="w-full bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded transition-colors flex items-center gap-2"
                >
                  <ChevronLeft size={16} />
                  Back to Overview
                </button>
                
                <div className="flex gap-2">
                  {currentRound > 1 && (
                    <button
                      onClick={() => navigateToRound(currentRound - 1)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition-colors flex items-center justify-center gap-2"
                    >
                      <ChevronLeft size={16} />
                      Round {currentRound - 1}
                    </button>
                  )}
                  
                  {currentRound < 4 && (
                    <button
                      onClick={() => navigateToRound(currentRound + 1)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition-colors flex items-center justify-center gap-2"
                    >
                      Round {currentRound + 1}
                      <ChevronRight size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-black text-white">
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-sm border-b border-red-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold text-red-400">SQL Murder Mystery</h1>
                <p className="text-gray-300">Database Detective Challenge</p>
              </div>
              
              {currentPage === 'round' && (
                <div className="bg-red-950/30 border border-red-600 rounded px-3 py-1">
                  <span className="text-sm">Round {currentRound}/4</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Trophy className="text-yellow-500" size={20} />
                <span className="text-xl font-bold">{score} pts</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-blue-400" size={20} />
                <span className="text-xl font-mono">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {currentPage === 'overview' ? <OverviewPage /> : <RoundPage />}
      </div>
    </div>
  );
};

export default SQLMurderMystery;
