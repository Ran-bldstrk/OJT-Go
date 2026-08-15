# OJT-Go RBAC

| Role | Core Permissions |
| --- | --- |
| `STUDENT` | Create sessions, view own credentials |
| `SUPERVISOR` | Approve or reject assigned sessions |
| `SCHOOL_COORDINATOR` | Manage placements and school requirements |
| `COMPANY_COORDINATOR` | Manage company supervisors and placements |
| `REGISTRAR` | Verify cumulative practicum records |
| `ADMIN` | Manage institutions, roles, and audit access |

Every approval and revocation path requires authorization tests.
