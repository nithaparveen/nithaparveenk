import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart';

class ProjectsSection extends StatelessWidget {
  const ProjectsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final isDesktop = MediaQuery.of(context).size.width > kDesktopWidth;
    
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: <Widget>[
        Text('Featured Projects', style: Theme.of(context).textTheme.headlineMedium),
        const Divider(color: kAccentColor, thickness: 3, endIndent: 250),
        const SizedBox(height: 40),
        
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: isDesktop ? 3 : 1,
            crossAxisSpacing: 30,
            mainAxisSpacing: 30,
            childAspectRatio: isDesktop ? 1.0 : 1.5, // Adjust card height
          ),
          itemCount: 3,
          itemBuilder: (context, index) {
            return _ProjectCard(
              title: 'Project ${index + 1}: E-Commerce Redesign',
              description:
                  'A responsive e-commerce application using Flutter, focusing on a clean checkout flow and Riverpod state management. Achieved a 25% faster load time.',
              tags: const ['Flutter', 'Riverpod', 'Web'],
            );
          },
        ),
      ],
    );
  }
}

class _ProjectCard extends StatelessWidget {
  final String title;
  final String description;
  final List<String> tags;

  const _ProjectCard({
    required this.title,
    required this.description,
    required this.tags,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 5,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
      child: Padding(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Text(title,
                style: Theme.of(context).textTheme.bodyLarge!.copyWith(
                    fontWeight: FontWeight.bold, color: kPrimaryColor)),
            const SizedBox(height: 10),
            Text(description, style: Theme.of(context).textTheme.bodyMedium),
            const Spacer(),
            Wrap(
              spacing: 8.0,
              runSpacing: 4.0,
              children: tags.map((tag) => Chip(
                label: Text(tag, style: const TextStyle(fontSize: 12)),
                backgroundColor: kAccentColor.withOpacity(0.2),
                labelStyle: const TextStyle(color: kPrimaryColor),
              )).toList(),
            ),
            const SizedBox(height: 10),
            TextButton.icon(
              onPressed: () {},
              icon: const Icon(Icons.link, size: 18, color: kPrimaryColor),
              label: Text('View Project / GitHub', style: TextStyle(color: kPrimaryColor)),
            )
          ],
        ),
      ),
    );
  }
}
