#!/usr/bin/env bun
import { Command } from "commander";
import * as fs from "fs";
import { parseShiftData, formatShiftForDisplay } from "./lib/parser.js";
import { authorize, addShiftsToCalendar, listCalendars } from "./lib/calendar.js";

const program = new Command();

program
  .name("photo2cal")
  .description("Add shift schedules to Google Calendar")
  .version("1.0.0");

program
  .command("auth")
  .description("Authenticate with Google Calendar")
  .action(async () => {
    try {
      console.log("Starting authentication...");
      const auth = await authorize();
      console.log("Authentication successful!");
      await listCalendars(auth);
    } catch (error: any) {
      console.error("Error:", error.message);
      process.exit(1);
    }
  });

program
  .command("calendars")
  .description("List available Google Calendars")
  .action(async () => {
    try {
      const auth = await authorize();
      await listCalendars(auth);
    } catch (error: any) {
      console.error("Error:", error.message);
      process.exit(1);
    }
  });

program
  .command("import")
  .description("Import shifts from a JSON file and add them to Google Calendar")
  .argument("<json>", "Path to the shifts JSON file")
  .option("-c, --calendar <id>", "Calendar ID (default: primary)", "primary")
  .option("-t, --title <title>", "Event title prefix", "シフト")
  .option("-y, --yes", "Skip confirmation prompt", false)
  .action(async (jsonPath: string, options: { calendar: string; title: string; yes: boolean }) => {
    try {
      const content = fs.readFileSync(jsonPath, "utf-8");
      const rawData = JSON.parse(content);
      const shifts = parseShiftData(rawData);

      console.log(`Found ${shifts.length} shifts for ${rawData.year}年${rawData.month}月:\n`);
      shifts.forEach((shift) => {
        console.log(`  ${formatShiftForDisplay(shift)}`);
      });

      if (!options.yes) {
        console.log("\nProceed with adding these shifts to Google Calendar? (y/n)");
        const response = await new Promise<string>((resolve) => {
          process.stdin.once("data", (data) => resolve(data.toString().trim()));
        });
        if (response.toLowerCase() !== "y") {
          console.log("Cancelled.");
          process.exit(0);
        }
      }

      console.log("\nAuthorizing with Google Calendar...");
      const auth = await authorize();

      console.log("\nAdding shifts to calendar...\n");
      await addShiftsToCalendar(auth, shifts, options.calendar, options.title);

      console.log("\nDone!");
    } catch (error: any) {
      console.error("Error:", error.message);
      process.exit(1);
    }
  });

program.parse();
