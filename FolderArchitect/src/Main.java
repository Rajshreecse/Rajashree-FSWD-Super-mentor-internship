
import java.io.*;

public class Main {
    public static void main(String[] args) {
        try {
            File file = new File("data/input.txt");
            BufferedReader br = new BufferedReader(new FileReader(file));

            String line;

            System.out.println("Reading file:");

            while ((line = br.readLine()) != null) {
                System.out.println(line);
            }

            br.close();
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
    }
}