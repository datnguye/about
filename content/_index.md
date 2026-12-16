+++
title = "Dat Nguyen - Data & AI Engineering"
template = "index.html"

[extra]
# Site Configuration
github_url = "https://github.com/datnguye"
linkedin_url = "https://linkedin.com/in/datnguye"
blog_url = "/blog/"

# Section Titles
facts_section_title = "Random Facts"
journey_section_title = "The Journey"
services_section_title = "What I Actually Do"
cta_section_title = "Want Data Consulting & Education?"

# CTA Section
cta_description = "Whether you need expert data consulting for your next platform, comprehensive training for your team, or curriculum design that actually makes sense, let's turn your data challenges into learning opportunities."

# CTA Buttons
cta_primary_text = "Connect"
cta_primary_icon = "fab fa-linkedin"
cta_secondary_text = "Read My Blog"
cta_secondary_icon = "fas fa-book-open"
cta_tertiary_text = "View Projects"
cta_tertiary_icon = "fas fa-code"

# Hero Section
[extra.hero]
greeting = "HelloWorld().llm('hi')"
prefix = "I'm"
name = "Dat"
pronunciation = "pronounced as"
pronunciation_phonetic = "/that/"
traits = [
    { icon = "fas fa-baby-carriage", text = "a Dad engineer" },
    { icon = "fas fa-droplet", text = "a blood of Data & AI" },
    { icon = "fas fa-terminal", text = "an Agentic Coder" },
]
sql_code = '''<span class="tok-key">SELECT</span> <span class="tok-key">TOP</span> <span class="tok-val">1</span> someone<br>
<span class="tok-key">FROM</span> world<br>
<span class="tok-key">WHERE</span> is_awesome = <span class="tok-key">true</span><br>
<span class="tok-key">ORDER BY</span> name <span class="tok-key">DESC</span>;'''

# Hero Agent Session
[extra.hero.session]
path = "~/world"
status = "1 agent running"
prompt = "find me someone awesome"
plan = "Easy. I'll check the world table."
tool = "Query(world)"
result = "1 row returned: YOU"

# Hero Buttons
[extra.hero.buttons]
primary_text = "Stalk My Journey"
primary_icon = "fas fa-rocket"
primary_href = "#facts"
secondary_text = "View Resume"
secondary_icon = "fas fa-file-alt"
secondary_href = "/resume/"

[[extra.fun_facts]]
number = "10+"
description = "Years of Making Data Behave"

[[extra.fun_facts]]
number = "∞"
description = "Cups of Coffee Consumed"

[[extra.fun_facts]]
number = "No"
description = "Life"

[[extra.fun_facts]]
number = "999+"
description = "Regrets About This Path"

[[extra.journey_chapters]]
period = "2013 - 2018"
title = "Chapter 1: The SQL Foundation"
description = "Starting at Capgemini then moving to Titan DMS, I discovered that databases aren't just storage boxes—they're treasure chests of insights. From maintaining enterprise systems to leading database teams across multiple countries, I mastered the art of making SQL Server behave (and occasionally apologizing to it)."
technologies = ["SQL Server", "T-SQL", "SSIS/SSRS", ".NET Core"]
visual = "tsql"

[[extra.journey_chapters]]
period = "2019 - 2021"
title = "Chapter 2: The Cloud & Analytics Era"
description = "At Trax Global and Portt, the data got bigger and cloud became king. I migrated from SSIS ETL to Azure Data Factory, built OLAP cubes, and delivered the first GA release of a next-gen Analytics product with Snowflake and dbt. This is where I learned that data pipelines are like plumbing—nobody notices until 3 AM debugging sessions happen."
technologies = ["Azure Data Factory", "Snowflake", "dbt", "Power BI"]
visual = "alerts"

[[extra.journey_chapters]]
period = "2022 - 2024"
title = "Chapter 3: The Modern Data Stack Master"
description = "At Infinite Lambda, I became the architect of end-to-end data platforms across Finance, Retail, and Gaming. Leading teams, mastering the modern data stack (Fivetran, dbt, Snowflake, Looker), and becoming a seasoned OSS contributor with tools like dbterd. This is where Python, SQL, and leadership skills converged beautifully."
technologies = ["dbt", "Fivetran", "Python", "Terraform"]
visual = "lineage"

[[extra.journey_chapters]]
period = "2025 - Present"
title = "Chapter 4: Data & AI Architecture, Engineering & Education"
description = "Plot twist: Now I'm teaching both humans AND machines! At Foundry AI Academy, I develop curriculum for AI and data engineering while continuing to architect data platforms at Infinite Lambda. From prompt to context to harness engineering, I've evolved from organizing data to teaching AI agents how to reason about it—and occasionally debugging their existential crises at 3 AM."
technologies = ["Harness Engineering", "AI Training", "Curriculum Design"]
visual = "harness"

[[extra.services]]
icon = "fas fa-utensils"
title = "Data Cooking"
description = "I speak fluent SQL, Python, and occasionally interpretive dance when explaining complex data flows. Your data has stories to tell—I'm just the translator."

[[extra.services]]
icon = "fas fa-diagram-project"
title = "Pipeline Architecture"
description = "Building data pipelines that are more reliable than my morning coffee routine. ETL, ELT, or TLTE (That Looks Totally Epic)—I've done them all."

[[extra.services]]
icon = "fas fa-robot"
title = "Data & AI Engineering"
description = "Creating AI agents that are smarter than a fifth-grader (most of the time). From RAG to multi-agent systems, I make machines think so you don't have to."

[[extra.services]]
icon = "fas fa-cloud"
title = "Cloud Navigation"
description = "Expert in making data fly through the clouds without getting lost. AWS, Snowflake, or your grandma's server—I can make it work."

[[extra.services]]
icon = "fas fa-bullseye"
title = "Problem Solving"
description = "\"It's impossible\" is just another way of saying \"hold my coffee\". If there's data involved, there's always a solution (usually involving Python)."

[[extra.services]]
icon = "fas fa-book-open"
title = "Knowledge Sharing"
description = "Writing technical blogs that are actually readable. Because if you can't explain it simply, you probably copied it from Stack Overflow."

+++