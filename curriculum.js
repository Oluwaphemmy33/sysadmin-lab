export const levels = [
  [
    "Foundations",
    "Support Windows users and troubleshoot common workstation issues.",
    [
      [
        "Windows client OS",
        "windows"
      ],
      [
        "Active Directory basics",
        "directory"
      ],
      [
        "Networking fundamentals",
        "network"
      ],
      [
        "Windows installation and imaging",
        "imaging"
      ],
      [
        "Group Policy basics",
        "policy"
      ],
      [
        "Troubleshooting toolkit",
        "tools"
      ],
      [
        "Ticketing and ITIL basics",
        "tickets"
      ],
      [
        "Microsoft 365 basics",
        "m365"
      ]
    ]
  ],
  [
    "Core Administration",
    "Manage on-premises infrastructure and Microsoft 365 services.",
    [
      [
        "Active Directory — FSMO, trusts, replication, sites and subnets"
      ],
      [
        "Group Policy — security, drive maps, software deployment, gpresult and RSoP"
      ],
      [
        "Windows Server — roles, Server Manager, updates and hardening"
      ],
      [
        "DNS and DHCP — zones, records, scopes and reservations"
      ],
      [
        "File services — NTFS, shares, DFS, quotas and FSRM",
        "simulator"
      ],
      [
        "PowerShell — cmdlets, pipeline, variables, remoting and modules"
      ],
      [
        "Hyper-V — VMs, checkpoints, switches and VHDX"
      ],
      [
        "Active Directory Certificate Services"
      ],
      [
        "Backup and recovery — Windows Server Backup and restores"
      ],
      [
        "Microsoft 365 — Exchange Online, mailboxes, Entra users and licensing"
      ]
    ]
  ],
  [
    "Advanced Operations",
    "Automate, secure and recover production services.",
    [
      [
        "Advanced PowerShell — functions, error handling, DSC and bulk automation"
      ],
      [
        "Hybrid identity — Entra Connect, SSO, MFA and Conditional Access"
      ],
      [
        "Windows security — BitLocker, LAPS, AppLocker, WDAC, Defender for Endpoint and Firewall"
      ],
      [
        "Storage — ReFS, NTFS, Storage Spaces, iSCSI and migration"
      ],
      [
        "Failover clustering — roles, quorum and load balancing"
      ],
      [
        "Remote Desktop Services — session collections and licensing"
      ],
      [
        "Patching — WSUS, update rings and configuration baselines"
      ],
      [
        "Intune and MDM — enrollment, compliance and application deployment"
      ],
      [
        "Monitoring — event forwarding, Performance Monitor and Azure Monitor"
      ],
      [
        "Disaster recovery — RPO, RTO, restore tests and failover"
      ]
    ]
  ],
  [
    "Architecture and Strategy",
    "Design infrastructure, lead changes and mentor administrators.",
    [
      [
        "Hybrid Azure — VNets, NSGs, VMs, Entra Domain Services, VPN and ExpressRoute"
      ],
      [
        "Entra architecture — hybrid join, PIM, Identity Protection and governance"
      ],
      [
        "Enterprise deployment — Autopilot, Configuration Manager and imaging pipelines"
      ],
      [
        "Automation and IaC — Azure Automation, ARM, Bicep, Ansible and Terraform"
      ],
      [
        "Advanced security — Zero Trust, Sentinel, privileged workstations and attack surface reduction"
      ],
      [
        "Virtualization at scale — Azure Virtual Desktop, Hyper-V clusters and Storage Spaces Direct"
      ],
      [
        "Capacity planning — baselines and bottleneck analysis"
      ],
      [
        "Documentation — runbooks, change management and DR playbooks"
      ],
      [
        "Mentoring and stakeholder skills — incidents, vendors and cost optimization"
      ]
    ]
  ]
];

export const labs = {
  "windows": {
    "title": "Recover a Windows user profile",
    "brief": "A user can sign in, but their desktop is empty. Windows displays a message that it signed them in with a temporary profile.",
    "objectives": [
      [
        "Where do you look first?",
        "Filter the Application log for User Profile Service events",
        [
          "Reset the user's password",
          "Reinstall the Microsoft 365 apps"
        ],
        "Profile Service events can identify the profile path and why Windows could not load it."
      ],
      [
        "The old profile contains local files. What do you do before repairing it?",
        "Back up and verify the user's local files",
        [
          "Delete the profile folder",
          "Ask the user to save everything in the temporary profile"
        ],
        "A verified copy protects the files before any profile repair. Temporary profile changes can disappear at sign-out."
      ]
    ]
  },
  "directory": {
    "title": "Onboard a domain user",
    "brief": "A new Finance analyst needs access to the Finance share. The onboarding request is approved. The share already grants access to a Finance security group.",
    "objectives": [
      [
        "Where should you create the account?",
        "In the designated user OU in Active Directory",
        [
          "In the local Administrators group",
          "In the DNS forward lookup zone"
        ],
        "An OU organizes directory objects and can be used to scope policy and delegated administration."
      ],
      [
        "How do you grant access?",
        "Add the account to the approved Finance security group",
        [
          "Add the user to Domain Admins",
          "Create a distribution list for the user"
        ],
        "Use the existing security group so permissions can be managed and reviewed centrally."
      ]
    ]
  },
  "network": {
    "title": "Restore name resolution",
    "brief": "The workstation can reach its default gateway. The file server responds by IP. ipconfig /all shows that the workstation uses a public DNS resolver. The domain DNS server is 10.20.0.10.",
    "objectives": [
      [
        "What test isolates the problem?",
        "nslookup files.corp.example 10.20.0.10",
        [
          "ping 127.0.0.1",
          "tasklist"
        ],
        "Querying the internal resolver directly checks whether it can resolve the internal record."
      ],
      [
        "The internal resolver returns the correct IP. All domain clients received the public resolver via DHCP. What do you fix?",
        "Correct the DHCP DNS server option and renew the lease",
        [
          "Change the subnet mask",
          "Create a static route on the file server"
        ],
        "The client already has connectivity. Renewing its lease picks up the corrected resolver option."
      ]
    ]
  },
  "imaging": {
    "title": "Prepare a Windows installation",
    "brief": "A pilot laptop boots from installation media, but Setup shows no drive. Firmware sees the SSD, and the hardware vendor lists a storage controller driver.",
    "objectives": [
      [
        "What is the next targeted step?",
        "Load the signed storage driver for that model during Setup",
        [
          "Install an audio driver",
          "Wipe the drive from another computer"
        ],
        "Setup needs a driver for the storage controller before it can see the disk."
      ],
      [
        "A legacy MDT task sequence exists. How do you plan new deployment work?",
        "Document the MDT workflow and pilot supported provisioning or imaging",
        [
          "Create a new MDT rollout as the default standard",
          "Use the same image on every model without driver checks"
        ],
        "MDT is retired. Select a supported workflow such as Autopilot provisioning or Configuration Manager OS deployment based on the requirement."
      ]
    ]
  },
  "policy": {
    "title": "Verify a Group Policy rollout",
    "brief": "Finance users need a mapped drive wherever they sign in. A GPO contains the correct mapping under User Configuration. Loopback processing is disabled.",
    "objectives": [
      [
        "Where do you link the GPO?",
        "To the OU containing the intended user accounts",
        [
          "To an unrelated workstation OU",
          "To the DNS forward lookup zone"
        ],
        "User policies normally follow the user object. Linking in the user OU scopes the rollout to its intended location."
      ],
      [
        "How do you verify what actually applied after signing in?",
        "Run gpresult /r and check the user policy results",
        [
          "Run ipconfig /flushdns",
          "Open Disk Management"
        ],
        "The result lists applied and filtered Group Policy objects for the session."
      ]
    ]
  },
  "tools": {
    "title": "Investigate a slow workstation",
    "brief": "A user reports that Windows becomes slow during video calls. The issue is happening now.",
    "objectives": [
      [
        "Which tool helps see the immediate resource bottleneck?",
        "Task Manager, sorted by CPU or memory usage",
        [
          "Active Directory Sites and Services",
          "DHCP Manager"
        ],
        "Task Manager shows whether a process is consuming a disproportionate share of a resource during the slowdown."
      ],
      [
        "The app also crashed at 09:42. Where do you look for the crash details?",
        "Check the Application log around 09:42 in Event Viewer",
        [
          "Clear all event logs",
          "Flush the DNS cache"
        ],
        "Correlating event timestamps with the report can identify the application and failure recorded by Windows."
      ]
    ]
  },
  "tickets": {
    "title": "Triage a support ticket",
    "brief": "A branch reports that nobody can open the shared drive. A separate employee has requested access to a printer that is working normally.",
    "objectives": [
      [
        "How do you classify the branch report?",
        "Service incident",
        [
          "Standard service request",
          "Planned change"
        ],
        "An unexpected interruption to an existing service is an incident. A printer access request follows its request workflow."
      ],
      [
        "The branch incident is approaching its response target. What next?",
        "Update the ticket and escalate with impact, evidence and actions already taken",
        [
          "Close it to stop the SLA timer",
          "Wait for another user to report it"
        ],
        "Escalation gives the resolver team enough context to act and keeps the affected users informed."
      ]
    ]
  },
  "m365": {
    "title": "Provision a Microsoft 365 user",
    "brief": "A new employee needs Exchange Online, OneDrive and Teams. Their Entra account exists but has no assigned license.",
    "objectives": [
      [
        "What do you verify before assigning services?",
        "Usage location and the approved license or licensing group",
        [
          "The IP address of the office printer",
          "Membership in Global Administrators"
        ],
        "Usage location and licensing policy determine how the user's services can be assigned."
      ],
      [
        "After assigning the license, what confirms the work?",
        "Check provisioning and verify the user can access the intended services",
        [
          "Grant global admin rights",
          "Close the request as soon as the license is selected"
        ],
        "Provisioning can take time. Validate the mailbox and other intended services before closing the ticket."
      ]
    ]
  }
};
