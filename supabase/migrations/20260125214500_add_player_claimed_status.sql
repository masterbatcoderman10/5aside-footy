-- Add is_claimed column to players
ALTER TABLE public.players ADD COLUMN IF NOT EXISTS is_claimed boolean DEFAULT false;

-- Backfill existing data
UPDATE public.players
SET is_claimed = true
WHERE id IN (SELECT player_id FROM public.users WHERE player_id IS NOT NULL);

-- Create trigger function
CREATE OR REPLACE FUNCTION public.handle_player_claimed_status()
RETURNS TRIGGER AS $$
BEGIN
  -- Handle Unclaim (Update changing ID, or Delete)
  IF (TG_OP = 'DELETE' OR TG_OP = 'UPDATE') AND OLD.player_id IS NOT NULL THEN
    -- Only unclaim if it's a delete OR the player_id actually changed
    IF TG_OP = 'DELETE' OR NEW.player_id IS DISTINCT FROM OLD.player_id THEN
       UPDATE public.players SET is_claimed = false WHERE id = OLD.player_id;
    END IF;
  END IF;

  -- Handle Claim (Insert, or Update setting ID)
  IF (TG_OP = 'INSERT' OR TG_OP = 'UPDATE') AND NEW.player_id IS NOT NULL THEN
     -- Only claim if it's an insert OR the player_id actually changed
     IF TG_OP = 'INSERT' OR NEW.player_id IS DISTINCT FROM OLD.player_id THEN
        UPDATE public.players SET is_claimed = true WHERE id = NEW.player_id;
     END IF;
  END IF;

  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger
DROP TRIGGER IF EXISTS on_user_player_claim_change ON public.users;
CREATE TRIGGER on_user_player_claim_change
AFTER INSERT OR UPDATE OF player_id OR DELETE ON public.users
FOR EACH ROW EXECUTE FUNCTION public.handle_player_claimed_status();
