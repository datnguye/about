+++
title = "Resume"
template = "resume.html"

[extra]
name = "Dat Nguyen"
title = "Data & AI Consultant cum Tech Lead"
traits = [
    { icon = "fas fa-baby-carriage", text = "a Dad engineer" },
    { icon = "fas fa-droplet", text = "a blood of Data & AI" },
    { icon = "fas fa-terminal", text = "an Agentic Coder" },
]
bio = "With data literally in my name and AI in my veins, I help companies make smarter decisions than my phone's autocorrect. From transforming messy spreadsheets into insightful dashboards to building data pipelines that actually work at 3 AM, I specialize in turning your \"I think\" into \"I know\" with the power of cloud-scale analytics and a dash of machine learning magic."
avatar = "/images/avatar.jpg"
avatar_alt = "Dat Nguyen"
tags = ["teamplayer", "fastlearning", "selfmotivated", "goodsoccer"]
skills_tools = [
    "dbt",
    "Snowflake",
    "Fivetran",
    "Python",
    "Looker",
    "PowerBI",
    "dbtCloud",
    "Airflow",
    "Terraform",
    "Azure",
    "AWS",
    "GCP",
    "dlt",
    "PromptEngineering",
    "ContextEngineering"
]

[extra.contact]
website = "https://about.datnguye.me"
email = "datnguyen.it09@gmail.com"
phone = "+84 979 414 691"
location = "Ho Chi Minh, Vietnam"
linkedin = "https://www.linkedin.com/in/datnguye"
github = "https://github.com/datnguye"

[[extra.awards]]
icon_class = "fas fa-trophy"
title = "Value Champion - Excellence"
organization = "Infinite Lambda"
year = "2024"
description = "The nominee has consistently performed work to the best of their ability and has inspired colleagues by demonstrating a strong commitment to quality in their work."

[[extra.certifications]]
title = "dbt Architect"
organization = "dbt Labs"
year = "2024"
url = "https://credentials.getdbt.com/ceedc842-d977-4d79-87d9-e678881a5816#acc.KS5omZJz"
icon = "/images/dbt-icon.png"
description = ""

[[extra.certifications]]
icon_class = "fas fa-snowflake"
title = "SnowPro Advanced: Architect"
organization = "Snowflake"
year = "2026"
url = "https://achieve.snowflake.com/31e70a0e-99aa-422c-bec2-501c0a916365"
description = ""

[[extra.certifications]]
title = "dbt Developer"
organization = "dbt Labs"
year = "2023"
url = "https://credentials.getdbt.com/aeaef49c-58e1-4bab-a93e-847a472ac640#acc.HvCFu1yJ"
icon = "/images/dbt-icon.png"
description = ""

[[extra.education]]
degree = "Bachelor of Science in Information Technology"
school = "University of Science (IT)"
year = "2013"
gpa = "7.89/10"
description = ""

[[extra.languages]]
name = "Vietnamese"
level = "Native"
percentage = 100
description = ""

[[extra.languages]]
name = "English"
level = "Professional"
percentage = 85
description = "Good at verbal communication. Excellent at reading and writing technical documents."

[[extra.languages]]
name = "French"
level = "Basic"
percentage = 30
description = "A2 level. Limited for working environment."

[[extra.references]]
icon_class = "fas fa-user"
name = "Mrs Huyen Sutton"
title = "Development Team Lead - DBA of Titan DMS"
email = "huyen.sutton@titandms.com.au"
description = ""

[[extra.skills_databases]]
name = "Snowflake"
percentage = 95

[[extra.skills_databases]]
name = "SQL Server"
percentage = 90

[[extra.skills_databases]]
name = "BigQuery"
percentage = 85

[[extra.skills_databases]]
name = "MySQL"
percentage = 80

[[extra.skills_databases]]
name = "PostgreSQL"
percentage = 75

[[extra.skills_programming]]
name = "SQL"
level = 10
preference = 10

[[extra.skills_programming]]
name = "Python"
level = 8
preference = 9

[[extra.skills_programming]]
name = "Shell"
level = 8
preference = 8

[[extra.skills_programming]]
name = "JavaScript"
level = 6
preference = 6

[[extra.skills_programming]]
name = "C#"
level = 6
preference = 5

[[extra.experience]]
current = true
title = "Technical Trainer"
company = "Foundry AI Academy"
period = "Mar 2025 - Present"
responsibilities = [
    "Providing technical training on AI and data engineering topics",
    "Developing curriculum for advanced data and AI courses",
    "Mentoring students in practical AI applications"
]

[[extra.experience]]
current = true
title = "Data & AI Consultant cum Tech Lead"
company = "Infinite Lambda"
period = "Jan 2022 - Present"
responsibilities = [
    "Leading the team of 5 engineers to provide the promptly supports to the Production day-to-day in the Retail project",
    "Designing & building the end-to-end data platform for various clients in multiple domains such as Finance, Retail, Gaming",
    "Current tech stacks: Fivetran, dbt, Looker, Power BI, Snowflake, BigQuery, dbt Cloud, Airflow, Terraform",
    "Being the trainer and providing the training materials with the highly customized curriculum to each client",
    "Becoming the seasoned OSS contributor and being the lead contributor of many packages such as datnguye/dbterd, infinitelambda/dq-tools, infinitelambda/diqu, infinitelambda/dbt-tags"
]
links = [
    { text = "datnguye/dbterd", url = "https://github.com/datnguye/dbterd" },
    { text = "infinitelambda/dq-tools", url = "https://github.com/infinitelambda/dq-tools" },
    { text = "infinitelambda/diqu", url = "https://github.com/infinitelambda/diqu" },
    { text = "infinitelambda/dbt-tags", url = "https://github.com/infinitelambda/dbt-tags" }
]

[[extra.experience]]
title = "Analytic Engineering Lead"
company = "Portt"
period = "Apr 2021 - Dec 2021"
responsibilities = [
    "Building successfully (1st GA release on August 2021) the new generation of Analytics product with new technologies e.g. Snowflake, dbt and Power BI",
    "Leading the VN team (3 members) and consulting closely the raw requirements from AU team",
    "Designing the Data Warehouse/Data Mart(s) with Kimball's approach",
    "Implementing the ELT/ETL pipelines, the data flows from Core system (Azure SQL Server) to the Power BI service",
    "Doing the dockerized app/service(s) for auto CI/CD on Azure DevOps which are running in Kubernetes service"
]

[[extra.experience]]
title = "Database Team Lead / Data Analyst"
company = "Trax Global"
period = "Feb 2020 - Dec 2020"
responsibilities = [
    "Managing the database team having the members working in Viet Nam and India",
    "Doing the database modeling using DBML for the various of CRM systems (domain: Automotive Industry)",
    "Well taking role as Data Engineer/Data Analyst in the Inventory project with doing the OLAP SSAS Cube and Excel Pivot",
    "Doing the migration from SSIS ETL on-premises to Azure cloud (Azure Data Factory) with running multiple data pipelines in Batch mode",
    "Working as the expert database member in the customer's companies to do daily monitoring, performance tuning, ETL developing and reporting"
]

[[extra.experience]]
title = "Senior Database Developer / DBA"
company = "Trax Global"
period = "Mar 2019 - Jan 2020"
responsibilities = [
    "Being involved in providing the APIs and the replication services for an E-commerce system using .NET Core",
    "Developing various of BI portals of the CRM systems",
    "Database performance tuning and optimization"
]

[[extra.experience_older]]
title = "Database Team Lead"
company = "Titan DMS"
period = "Jan 2018 - Feb 2019"
responsibilities = [
    "Managing the database team with ~10 members in Viet Nam",
    "Leading in the database designing/modelling",
    "Production supporting with contacting internally to co-workers in Australia, UK, Thailand, and South Africa"
]

[[extra.experience_older]]
title = "Senior Database Developer & DBA"
company = "Titan DMS"
period = "Jan 2016 - Dec 2017"
responsibilities = [
    "Excellent working in the database development side",
    "Doing the performance tuning and optimizing",
    "Promptly well handling the Administration stuffs such as server daily status, backup & restore, database corruption, database moving, etc. in the automation approach"
]

[[extra.experience_older]]
title = "Software Engineer / Database Developer & DBA"
company = "Titan DMS"
period = "Jun 2015 - Dec 2016"
responsibilities = [
    "Understanding the Automotive industry knowledges and getting many experiences in whole ERP system (including accounting)",
    "Creating and managing the CI/CD flow for the databases",
    "Working on a couple of web projects – internal portal at the backend side"
]

[[extra.experience_older]]
title = "Senior Software Engineer"
company = "Capgemini Viet Nam"
period = "Apr 2014 - Jun 2015"
responsibilities = [
    "Working closely with internal co-workers (in France) to maintain the existing system",
    "Successfully doing Go-Live for the 1st phase of the HIRIS system by using SSIS/SSRS"
]

[[extra.experience_older]]
title = "Software Engineer"
company = "Capgemini Viet Nam"
period = "Aug 2013 - Mar 2014"
responsibilities = [
    "Maintaining CV, Staff Management, Performance Evaluation, Project Bid System, Project Management, Financial Management System and CMS Systems",
    "Working with SSIS/SSRS for data integration and reporting"
]

[[extra.projects]]
title = "dbterd"
url = "https://github.com/datnguye/dbterd"
role = "Author"
description = "Generate Entity-Relationship Diagrams from dbt models."
tech = ["Python", "dbt", "DBML"]

[[extra.projects]]
title = "dbt-docs"
url = "https://github.com/datnguye/dbt-docs"
role = "Author"
description = "A modern, customisable static site for serving your dbt documentation."
tech = ["dbt", "Documentation", "Static Site"]

[[extra.projects]]
title = "dbt-tags"
url = "https://github.com/infinitelambda/dbt-tags"
role = "Lead contributor"
description = "Tag management system for dbt projects enabling better organization."
tech = ["Python", "dbt", "YAML"]

[[extra.projects]]
title = "Retail Data Platform"
role = "End-to-end data platform"
description = "Supporting near real-time analytics for retail operations. Built a platform that processes millions of transactions daily."
tech = ["Snowflake", "dbt", "Airflow", "Looker"]

[[extra.projects]]
title = "Analytics Product - Portt"
role = "Built new generation analytics product"
description = "For SaaS procurement platform. Delivered the 1st GA release in just 4 months."
tech = ["Snowflake", "dbt", "Power BI", "Docker", "Kubernetes"]

[[extra.projects]]
title = "Informatica to dbt Migration"
role = "Migration lead"
description = "Migrated legacy Informatica ETL workflows to a modern dbt-based transformation stack, modernizing pipelines and cutting maintenance overhead."
tech = ["Informatica", "dbt", "SQL", "Snowflake"]
+++