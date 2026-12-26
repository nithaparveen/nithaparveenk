import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart';

class ProjectSection extends StatelessWidget {
  const ProjectSection({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Key Projects',
          style: Theme.of(context).textTheme.headlineMedium,
        ),
        const Divider(color: kImageAccent, thickness: 1.5, height: 20, endIndent: 200),
        const SizedBox(height: 20),

        const ProjectGroup(
          company: 'Luminar TechnoHub',
          projects: [
            ProjectEntry(
              name: 'DIGIBANK',
              description:
                  'A modern banking application clone offering balance overview, transaction tracking, and REST API integration using Provider for state management.',
            ),
            ProjectEntry(
              name: 'PLACEMENT ASSISTANCE APP',
              description:
                  'A role-based platform connecting companies, students, and admins — enabling job postings, student applications, and admin dashboards.',
            ),
            ProjectEntry(
              name: 'SOCIAL MEDIA APPLICATION',
              description:
                  'A full-featured social app with post sharing, likes, and comment functionalities built with Flutter and Firebase.',
            ),
          ],
        ),
        const EntrySeparator(),
        const ProjectGroup(
          company: 'Spiderworks Technologies Pvt Ltd',
          projects: [
            ProjectEntry(
              name: 'OMNISELL CRM / M&G CRM / Fasttrack CRM',
              description:
                  'CRM suite for lead management, notifications, and team tracking — enhancing client engagement and sales productivity.',
            ),
            ProjectEntry(
              name: 'PROJECT PORTAL',
              description:
                  'A complete employee management and project tracking system with task listings, attendance, and dashboards.',
            ),
            ProjectEntry(
              name: 'DESAIHOMES CRM',
              description:
                  'Advanced CRM with lead assignment, follow-up automation, WhatsApp integration, and detailed reports.',
            ),
            ProjectEntry(
              name: 'PITTAPPILLIL',
              description:
                  'Internal barcode and stock tracking app for managing product data within the company ecosystem.',
            ),
          ],
        ),
        const EntrySeparator(),
        const ProjectGroup(
          company: 'UPC Group',
          projects: [
            ProjectEntry(
              name: 'UPCTONER',
              description:
                  'E-commerce application integrated with Shopify backend, optimized for smooth checkout and responsive design.',
            ),
            ProjectEntry(
              name: 'ARIZONE',
              description:
                  'Custom-built Flutter e-commerce platform designed for scalability and high performance.',
            ),
            ProjectEntry(
              name: 'HRM (Ongoing)',
              description:
                  'In-house Human Resource Management system with attendance tracking, leave management, and task modules.',
            ),
          ],
        ),
      ],
    );
  }
}

// --- Project Group Widget ---
class ProjectGroup extends StatelessWidget {
  final String company;
  final List<ProjectEntry> projects;
  const ProjectGroup({
    required this.company,
    required this.projects,
    super.key,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          company,
          style: Theme.of(context).textTheme.titleLarge!.copyWith(
                color: kImageAccent,
                fontWeight: FontWeight.bold,
              ),
        ),
        const SizedBox(height: 10),
        Column(children: projects),
      ],
    );
  }
}

// --- Project Entry Widget ---
class ProjectEntry extends StatelessWidget {
  final String name;
  final String description;
  const ProjectEntry({
    required this.name,
    required this.description,
    super.key,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6.0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.only(top: 6.0, right: 8.0),
            child: Icon(Icons.circle, size: 6, color: kImageAccent),
          ),
          Expanded(
            child: RichText(
              text: TextSpan(
                style: Theme.of(context).textTheme.bodyMedium!.copyWith(height: 1.6),
                children: [
                  TextSpan(
                    text: '$name: ',
                    style: const TextStyle(
                      fontWeight: FontWeight.w600,
                      color: kPrimaryText,
                    ),
                  ),
                  TextSpan(text: description),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
// --- NEW WIDGET: Separator for Experience Entries ---
class EntrySeparator extends StatelessWidget {
  const EntrySeparator({super.key});
  
  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 30),
      child: Divider(
        color: kImageAccent.withOpacity(0.3), // Subtle gold line
        thickness: 0.5,
        height: 1,
      ),
    );
  }
}