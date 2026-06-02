Prompting
for the Full Stack Use
a
structured
approach
with clear, distinct prompts
for each part of the
system.This
ensures
the
AI
can
provide
detailed
and
accurate
code
snippets
and
architectural
advice.
1
Frontend & (UI / UX)
Prompt
Objective: Generate
code
for the main species search
and
dashboard
interface
with a focus
on
animation
and
interactive
design.Prompt
: "You are a front-end developer for a scientific data platform. Create a responsive and highly animated web page using React, with a dark, ocean-themed color palette. The page's main feature is a search bar that, upon user input, dynamically filters through a list of marine species. When a user selects a species, transition smoothly to a dedicated 'species dashboard.' This dashboard must include distinct sections for: 1) a hero image with a slow, parallax-scrolling effect, 2) an animated, interactive map showing the species' distribution (using a library like Leaflet), and 3) a set of animated data visualization components (e.g., a bar chart that grows, a line graph that draws itself) for key metrics like temperature correlation and population trends. Provide the React component structure, sample CSS for animations, and placeholder data.\" Key elements: React, CSS animations, Leaflet, interactive components, dark theme, smooth transitions. 2. Backend & API Prompt Objective: Design the backend architecture for data ingestion and API endpoints that serve the frontend. Prompt: \"You are a backend architect building a unified data platform. Design a RESTful API using Node.js and Express. The platform must handle heterogeneous data from multiple sources (e.g., CSV, JSON, raw text). Create an automated data ingestion pipeline that validates and standardizes incoming data. Define the API endpoints for the following functions: GET /species/:name to retrieve all detailed information for a specific species, GET /species/search?q=:query for live search suggestions, and POST /data/ingest to handle new data uploads. Include a brief explanation of how to handle data from unstructured sources like otolith descriptions and eDNA sequences, and how to store this in a NoSQL database like MongoDB. Provide example code for one API endpoint and the data ingestion logic.\" Key elements: RESTful API, Node.js/Express, automated data ingestion, MongoDB, handling heterogeneous data. 3. Data Visualization & AI Logic Prompt Objective: Generate Python code for the data analysis and visualization components, focusing on the AI-driven aspects. Prompt: \"You are a data scientist. Write a Python script using Pandas and Matplotlib/Plotly to analyze marine species data. The script should perform two main tasks: 1) Correlation Analysis: take a dataset containing species sightings and oceanographic data (e.g., temperature, salinity) and generate a correlation matrix heatmap to show how species abundance relates to environmental factors. 2) Interactive Visualization: Create a function that, given a species' data, generates a D3.js-ready JSON object for a dynamic bar chart showing population trends over time and a radial graph for ecomorphological data. Assume the data is pre-processed and clean." Key elements: Python, Pandas, Matplotlib/Plotly, correlation analysis, D3.js-ready JSON output.

and
\
like i want more species animals not only 5 like cover all imortant species liek 40,50 and also improve
global
distribution
section
make
it
feel
like
a
real
map, and
add
more
information
reagrding
species
and
also
add
some
more
images
and
vides
if available make
it
smooth
and
best
ui
and
add
india
southern
coastal
region
detailed
heat
map
